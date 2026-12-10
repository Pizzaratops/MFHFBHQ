// ============================================================
//  Tool: Playoff-Szenarien (10.12.2026, nach Vorbild Sleeper)
//  Für die letzten (max. 2) Wochen der Hauptrunde werden alle Ausgänge
//  der offenen Spiele durchgerechnet (2^Spiele Szenarien). Für jedes Team:
//  welche Plätze noch möglich sind und mit welchen Ergebnissen ein Platz
//  sicher ist (minimale Bedingungen per Quine-McCluskey).
//  Tiebreak wie die Tabelle (core/pages.js standings): Win%, bei ESPN-
//  Ligen mit tiebreak 'h2h' direkter Vergleich (nur bei gleich vielen
//  Duellen), sonst Punkte. Punkte-Tiebreaks werden mit dem aktuellen
//  Punktestand entschieden; liegen zwei Teams dabei <= 60 Punkte pro
//  offener Woche auseinander, wird der Weg als "⚖️ hängt an den Punkten"
//  markiert (wie Sleepers "Outscore X by N+").
//  Median-Ligen (DOPE) nicht unterstützt: Sleeper zeigt das dort selbst.
// ============================================================

(function () {
  const PF_CLOSE_PER_WEEK = 60;

  function engine(data, season, lastWeek, po, h2hMode) {
    const weekly = data.WEEKLY_SCORES[season] || {};
    const sched = ((data.SCHEDULE || {})[season]) || {};
    const end = (po.weekStart || 15) - 1;
    const games = [];
    for (let w = lastWeek + 1; w <= end; w++) (sched[w] || []).forEach(g => { if (g.home && g.away) games.push({ week: w, home: g.home, away: g.away }); });
    // Basis: Bilanz, PF, direkte Duelle bis lastWeek
    const base = {}, duel = {};
    const T = id => base[id] || (base[id] = { id, w: 0, l: 0, t: 0, pf: 0 });
    for (let w = 1; w <= lastWeek; w++) (weekly[w] || []).forEach(r => {
      const t = T(r.teamId); t.pf += r.points;
      if (r.points > r.opponentPoints) t.w++; else if (r.points < r.opponentPoints) t.l++; else t.t++;
      if (r.opponentId && r.opponentId !== r.teamId) {
        const k = r.teamId + '|' + r.opponentId, d = duel[k] || (duel[k] = { n: 0, w: 0, t: 0 });
        d.n++; if (r.points > r.opponentPoints) d.w++; else if (r.points === r.opponentPoints) d.t++;
      }
    });
    const ids = Object.keys(base);
    const remWeeks = Math.max(1, end - lastWeek);
    const pfClose = PF_CLOSE_PER_WEEK * remWeeks;

    // Ein Szenario: bits[i] = 1 → Heimteam von Spiel i gewinnt. Ergebnis: je Team {lo, hi}
    function rank(bits) {
      const rec = {}, du = {};
      ids.forEach(id => { rec[id] = { id, w: base[id].w, t: base[id].t, pf: base[id].pf }; });
      const addDuel = (a, b, win) => { const k = a + '|' + b, d = du[k] || (du[k] = { n: 0, w: 0, t: 0 }); d.n++; if (win) d.w++; };
      games.forEach((g, i) => {
        const hw = (bits >> i) & 1;
        if (rec[g.home]) rec[g.home].w += hw;
        if (rec[g.away]) rec[g.away].w += 1 - hw;
        addDuel(g.home, g.away, hw); addDuel(g.away, g.home, 1 - hw);
      });
      const D = k => { const a = duel[k] || { n: 0, w: 0, t: 0 }, b = du[k] || { n: 0, w: 0, t: 0 }; return { n: a.n + b.n, w: a.w + b.w, t: a.t + b.t }; };
      const pct = r => r.w + r.t / 2;
      const rows = Object.values(rec).sort((a, b) => (pct(b) - pct(a)) || (b.pf - a.pf));
      const res = {};
      let pos = 0;
      // Gruppe nach aktuellem Punktestand auflösen; knappe Abstände merken
      const byPf = grp => {
        const s = grp.slice().sort((a, b) => b.pf - a.pf);
        s.forEach((r, k) => { res[r.id] = { p: pos + k + 1, close: [] }; });
        for (let k = 0; k + 1 < s.length; k++) {
          const gap = s[k].pf - s[k + 1].pf;
          if (gap <= pfClose) { res[s[k].id].close.push({ o: s[k + 1].id, gap }); res[s[k + 1].id].close.push({ o: s[k].id, gap: -gap }); }
        }
      };
      for (let i = 0; i < rows.length;) {
        let j = i + 1;
        while (j < rows.length && pct(rows[j]) === pct(rows[i])) j++;
        const grp = rows.slice(i, j);
        if (grp.length === 1) res[grp[0].id] = { p: pos + 1, close: [] };
        else if (h2hMode) {
          const n = D(grp[0].id + '|' + grp[1].id).n;
          const even = n > 0 && grp.every(a => grp.every(b => a === b || D(a.id + '|' + b.id).n === n));
          if (even) {
            const hp = {};
            grp.forEach(a => { hp[a.id] = grp.reduce((s, b) => { if (a === b) return s; const d = D(a.id + '|' + b.id); return s + d.w + d.t / 2; }, 0); });
            const s = grp.slice().sort((a, b) => hp[b.id] - hp[a.id]);
            let off = 0;
            for (let k = 0; k < s.length;) {
              let m = k + 1;
              while (m < s.length && hp[s[m].id] === hp[s[k].id]) m++;
              const sub = s.slice(k, m);
              const save = pos; pos = save + off; byPf(sub); pos = save;
              off += sub.length; k = m;
            }
          } else byPf(grp);
        } else byPf(grp);
        pos += grp.length; i = j;
      }
      return res;
    }

    const N = 1 << games.length;
    const scen = [];
    for (let b = 0; b < N; b++) scen.push(rank(b));
    return { games, ids, base, scen, N, end };
  }

  // Quine-McCluskey: minimale Bedingungen (Würfel) für die Menge "on"; "dc" = egal
  function primes(nVars, on, dc) {
    const key = c => c.v + ':' + c.m;
    let cur = new Map();
    on.concat(dc).forEach(x => cur.set(x + ':0', { v: x, m: 0 }));
    const result = [];
    while (cur.size) {
      const next = new Map(), used = new Set();
      const arr = [...cur.values()];
      const byMask = {};
      arr.forEach(c => { (byMask[c.m] = byMask[c.m] || []).push(c); });
      Object.values(byMask).forEach(list => {
        const set = new Set(list.map(c => c.v));
        list.forEach(c => {
          for (let i = 0; i < nVars; i++) {
            const bit = 1 << i;
            if (c.m & bit || c.v & bit) continue;
            const o = c.v | bit;
            if (set.has(o)) {
              const n = { v: c.v, m: c.m | bit };
              next.set(key(n), n); used.add(key(c)); used.add(c.m + ':' + o);
              used.add(o + ':' + c.m);
            }
          }
        });
      });
      arr.forEach(c => { if (!used.has(key(c))) result.push(c); });
      cur = next;
    }
    // Greedy-Abdeckung der "on"-Minterme
    const covers = (c, x) => (x & ~c.m) === c.v;
    const left = new Set(on), chosen = [];
    const cands = result.filter(c => on.some(x => covers(c, x)));
    while (left.size) {
      let best = null, bc = -1;
      cands.forEach(c => { let k = 0; left.forEach(x => { if (covers(c, x)) k++; }); const free = nVars - popc(c.m); if (k > bc || (k === bc && best && free < nVars - popc(best.m))) { best = c; bc = k; } });
      if (!best || bc <= 0) break;
      chosen.push(best);
      [...left].forEach(x => { if (covers(best, x)) left.delete(x); });
    }
    return chosen.sort((a, b) => (nVars - popc(a.m)) - (nVars - popc(b.m)));
  }
  const popc = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };

  function render(ctx) {
    const { league, data, ui } = ctx;
    const e = ui.esc;
    const { season, weeks } = ui.seasonWeeks(data.WEEKLY_SCORES);
    if (!weeks.length) return ui.empty('Noch keine Saisondaten', 'Die Szenarien erscheinen gegen Ende der Hauptrunde.', '🔮');
    if (ui.hasMedian(data.WEEKLY_SCORES, season)) return ui.empty('Median-Liga', 'Für Ligen mit Median-Spiel zeigt Sleeper die Playoff-Szenarien selbst (Liga → Playoff Scenarios).', '🔮');
    const li = (data.LEAGUE_INFO && data.LEAGUE_INFO.settings) || {};
    const po = Object.assign({ teams: li.playoffTeams, weekStart: li.playoffWeekStart }, league.playoffs || {});
    if (!po.weekStart || !po.teams) return ui.empty('Playoff-Format unbekannt', 'Für diese Liga ist kein Playoff-Start hinterlegt.', '🔮');
    const lastWeek = weeks[weeks.length - 1];
    const left = po.weekStart - 1 - lastWeek;
    if (left <= 0) return ui.empty('Hauptrunde beendet', 'Alle Plätze stehen fest – siehe Standings.', '🏁');
    if (left > 2) return ui.empty('Noch zu früh', `Die Szenarien werden ab den letzten zwei Wochen der Hauptrunde berechnet (noch ${left} Wochen).`, '🔮');

    const team = ui.teamIndex(data.LEAGUE_TEAMS);
    const E = engine(data, season, lastWeek, po, po.tiebreak === 'h2h');
    if (!E.games.length) return ui.empty('Spielplan fehlt', 'Für die restlichen Wochen sind keine Paarungen hinterlegt.', '🔮');
    const nTeams = E.ids.length;
    const short = id => team(id).name;
    const cur = ui.standings(data.WEEKLY_SCORES, season, lastWeek, po.tiebreak === 'h2h' ? 'h2h' : '');
    const wk = [...new Set(E.games.map(g => g.week))];

    const litText = (me, gi, val) => {
      const g = E.games[gi];
      const win = val ? g.home : g.away, lose = val ? g.away : g.home;
      const wkTag = wk.length > 1 ? ` <span class="muted">(W${g.week})</span>` : '';
      if (win === me) return `<b class="pos">Sieg</b> gegen ${e(short(lose))}${wkTag}`;
      if (lose === me) return `<b class="neg">Niederlage</b> gegen ${e(short(win))}${wkTag}`;
      return `${e(short(win))} schlägt ${e(short(lose))}${wkTag}`;
    };
    const cubeHtml = (me, c) => {
      const lits = [];
      for (let i = 0; i < E.games.length; i++) if (!(c.m & (1 << i))) lits.push({ i, v: (c.v >> i) & 1, own: E.games[i].home === me || E.games[i].away === me });
      if (!lits.length) return '<i>egal wie es ausgeht</i>';
      lits.sort((a, b) => (b.own - a.own) || (a.i - b.i));
      return lits.map(l => litText(me, l.i, l.v)).join(' <span class="muted">+</span> ');
    };
    const placeLabel = p => {
      if (p === 1) return '🥇 Platz 1';
      if (p <= po.teams) return `Platz ${p} <span class="muted">(Playoffs)</span>`;
      if (p === nTeams) return `Platz ${p} <span class="muted">(Letzter)</span>`;
      return `Platz ${p}`;
    };

    const fmt = x => (Math.round(x * 10) / 10).toLocaleString('de-DE');
    // Text für eine Punkte-Bedingung: hold = aktuelle Reihenfolge bleibt, sonst Tausch
    const pfText = (me, c, hold) => {
      const o = e(short(c.o)), g = fmt(Math.abs(c.gap)), m = e(short(me));
      if (c.gap >= 0) return hold ? `${m} hält den Punkte-Vorsprung auf ${o} (aktuell +${g})` : `${o} überholt ${m} noch bei den Punkten (aktuell ${m} +${g})`;
      return hold ? `${m} bleibt bei den Punkten hinter ${o} (aktuell −${g})` : `${m} überholt ${o} noch bei den Punkten (aktuell −${g})`;
    };
    // Mögliche Plätze je Szenario: ohne knappen Punkte-Tiebreak genau einer,
    // sonst der aktuelle (Reihenfolge hält) plus je ein Tausch mit dem Nachbarn
    const options = x => !x.close.length ? [{ p: x.p, key: '' }]
      : [{ p: x.p, key: x.close.map(c => pfText(x.me, c, true)).join(' <span class="muted">und</span> ') }]
        .concat(x.close.map(c => ({ p: x.p + (c.gap < 0 ? -1 : 1), key: pfText(x.me, c, false) })));
    const covers = (c, x) => (x & ~c.m) === c.v;
    const MAX = 6;
    let hidden = 0;
    const cards = cur.map(r => {
      const id = r.teamId, t = team(id);
      const opt = E.scen.map(s => options(Object.assign({ me: id }, s[id])));
      const allP = opt.flat().map(o => o.p);
      const lo = Math.min(...allP), hi = Math.max(...allP);
      const poOut = allP.every(p => p > po.teams);
      const status = allP.every(p => p <= po.teams) ? '<span class="sc-badge in">✅ Playoffs sicher</span>' : poOut ? '<span class="sc-badge out">❌ Playoffs verpasst</span>' : '<span class="sc-badge open">⏳ Playoffs offen</span>';
      if (poOut) { hidden++; return ''; }
      const lines = [];
      for (let p = lo; p <= hi; p++) {
        const clean = [], cond = {};
        let possible = 0;
        opt.forEach((os, b) => {
          const hit = os.filter(o => o.p === p);
          if (!hit.length) return;
          possible++;
          hit.forEach(o => { if (!o.key) clean.push(b); else (cond[o.key] = cond[o.key] || []).push(b); });
        });
        if (!possible) continue;
        const share = Math.round(possible / E.N * 100);
        const fix = clean.length === E.N;
        let body = '';
        if (!fix) {
          const items = (clean.length ? primes(E.games.length, clean, []) : []).map(c => `<li>${cubeHtml(id, c)}</li>`);
          Object.entries(cond).forEach(([k, list]) => {
            primes(E.games.length, list, clean).forEach(c => items.push(`<li>${cubeHtml(id, c)}<div class="sc-pf">⚖️ und ${k}</div></li>`));
          });
          body = `<div class="muted sc-note">${items.length > 1 ? 'mit einer dieser Kombinationen:' : 'mit:'}</div><ol class="sc-list">${items.slice(0, MAX).join('')}</ol>${items.length > MAX ? `<div class="muted sc-note">+ ${items.length - MAX} weitere Kombinationen</div>` : ''}`;
        }
        lines.push(`<div class="sc-place"><div class="sc-head">${placeLabel(p)}${fix ? ' <span class="sc-badge in">fix</span>' : ` <span class="muted sc-share" title="In so vielen der ${E.N} Kombinationen ist dieser Platz möglich (jeder Ausgang gleich gezählt)">möglich in ${share} %</span>`}</div>${body}</div>`);
      }
      return `<details class="card sc-card"${lo !== hi ? ' open' : ''}>
        <summary class="sc-sum"><span class="sc-team">${e(t.emoji || '')} ${e(t.name)}</span><span class="muted">${ui.record(r)} · jetzt Platz ${cur.indexOf(r) + 1}</span><span class="sc-range">${lo === hi ? `fix Platz ${lo}` : `Platz ${lo}–${hi}`}</span>${status}</summary>
        <div class="sc-body">${lines.join('')}</div>
      </details>`;
    }).join('');

    const gamesHtml = E.games.map(g => `<span class="sc-game">${wk.length > 1 ? `W${g.week}: ` : ''}${e(short(g.home))} – ${e(short(g.away))}</span>`).join('');
    return `
      <div class="page-head"><h1>🔮 Playoff-Szenarien</h1>
        <div class="page-sub">Stand nach Woche ${lastWeek} · ${E.games.length} offene Spiele = ${E.N} mögliche Ausgänge · Top ${po.teams} in die Playoffs</div></div>
      <div class="card sc-games"><div class="muted" style="margin-bottom:6px">Noch offen ${wk.length > 1 ? `(W${wk[0]}–W${wk[wk.length - 1]})` : `in Woche ${wk[0]}`}:</div>${gamesHtml}</div>
      ${cards}
      ${hidden ? `<p class="muted sc-note">${hidden} Team${hidden > 1 ? 's' : ''} ohne Playoff-Chance ausgeblendet.</p>` : ''}
      <p class="explain">Gerechnet wird mit allen Kombinationen aus Sieg und Niederlage der offenen Spiele. Gleichstand wie in den Standings: ${po.tiebreak === 'h2h' ? 'zuerst direkter Vergleich der punktgleichen Teams (nur wenn alle gleich oft gegeneinander gespielt haben), dann ' : ''}erzielte Punkte. Beim Punkte-Tiebreak gilt der aktuelle Punktestand; liegen die Teams höchstens ${PF_CLOSE_PER_WEEK * Math.max(1, left)} Punkte auseinander, steht ⚖️ dabei: Dann zählt, wer in den letzten Wochen mehr Punkte holt. Die Prozentzahl zählt jede Kombination gleich – echte Siegchancen fließen nicht ein.</p>`;
  }

  MFHFB.pages.register({
    id: 'scenarios',
    section: 'standings',
    label: 'Playoff-Szenarien',
    icon: '🔮',
    applies: { scoring: ['points'] },
    data: ['teams', 'weekly-scores', 'schedule', '?league-info'],
    render,
  });
})();
