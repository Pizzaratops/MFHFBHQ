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
          const order = MFHFB.ui.h2hOrder(grp.map(r => r.id), (a, b) => { const d = D(a + '|' + b); return d.n ? { w: d.w, t: d.t, l: d.n - d.w - d.t } : null; }, id => grp.find(r => r.id === id).pf);
          order.forEach((st, k) => { res[st.id] = res[st.id] || { p: 0, close: [] }; res[st.id].p = pos + k + 1; });
          order.forEach(st => {
            if (st.byPf && st.pfGap <= pfClose) { res[st.id].close.push({ o: st.next, gap: st.pfGap }); (res[st.next] = res[st.next] || { p: 0, close: [] }).close.push({ o: st.id, gap: -st.pfGap }); }
          });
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


  // ============================================================
  //  Playoff-Bracket (15.12.2026): Sobald die Hauptrunde vorbei ist, zeigt die Seite
  //  den Turnierbaum. Setzliste = Standings nach der letzten Hauptrundenwoche (gleicher
  //  Tiebreak). Gespielt wird ohne Neusetzen (1–8, 4–5, 3–6, 2–7), Unentschieden gewinnt
  //  der besser Gesetzte. Ergebnis = Punkte des Teams in der Woche aus WEEKLY_SCORES,
  //  unabhängig davon, gegen wen ESPN/Sleeper es gepaart hat. Fehlende Punkte lassen sich
  //  in data/playoff-scores.js eintragen (PLAYOFF_SCORES[season][week][teamId] = Punkte).
  //  Woche abgeschlossen: alle NFL-Spiele der Woche haben ein Ergebnis (sport:matchup-
  //  advantage) oder es gibt schon Punkte aus der Folgewoche.
  // ============================================================
  function bracketOrder(n) { // Setzplätze in Turnierbaum-Reihenfolge, z. B. 8 → [1,8,4,5,3,6,2,7]
    let o = [1];
    while (o.length < n) { const m = o.length * 2 + 1; o = o.flatMap(x => [x, m - x]); }
    return o;
  }
  function computeBracket(data, ui, season, po, regEnd) {
    const stand = ui.standings(data.WEEKLY_SCORES, season, regEnd, po.tiebreak === 'h2h' ? 'h2h' : '');
    const nT = Math.min(po.teams, stand.length);
    if (nT < 2) return null;
    const seeds = stand.slice(0, nT).map((r, i) => ({ seed: i + 1, id: r.teamId, rec: ui.record(r) }));
    let size = 2; while (size < nT) size *= 2;
    const rounds = Math.log2(size);
    const weekly = (data.WEEKLY_SCORES || {})[season] || {};
    const manual = ((data.PLAYOFF_SCORES || {})[season]) || {};
    const sched = ((data.SCHEDULE || {})[season]) || {};
    const nfl = data.MATCHUP_ADVANTAGE && String(data.MATCHUP_ADVANTAGE.season) === String(season) ? data.MATCHUP_ADVANTAGE.schedule || {} : null;
    const pts = (w, id) => { const m = (manual[w] || {})[id]; if (m != null) return { v: +m, manual: true }; const r = (weekly[w] || []).find(x => x.teamId === id); return r ? { v: r.points } : null; };
    const hasPts = w => (weekly[w] || []).length > 0 || Object.keys(manual[w] || {}).length > 0;
    // Vergangene Saison = alles beendet (der NFL-Spielplan steht dann schon auf der neuen)
    const over = (data.MATCHUP_ADVANTAGE && Number(data.MATCHUP_ADVANTAGE.season) > Number(season)) || Object.keys(data.WEEKLY_SCORES || {}).some(y => Number(y) > Number(season));
    const isFinal = w => { if (hasPts(w + 1) || (over && hasPts(w))) return true; const g = nfl && nfl[w]; return !!(g && g.length && g.every(x => x.homeScore != null && x.awayScore != null)); };
    const roundName = (r) => { const left = rounds - r; return left === 0 ? 'Finale' : left === 1 ? 'Halbfinale' : left === 2 ? 'Viertelfinale' : left === 3 ? 'Achtelfinale' : `Runde ${r}`; };
    const bySeed = {}; seeds.forEach(x => { bySeed[x.seed] = x; });
    // Runde 1: Paare aus der Baumreihenfolge, fehlende Setzplätze = Freilos
    let slots = bracketOrder(size).map(sd => bySeed[sd] || null);
    const R = [];
    const losersSF = [];
    for (let r = 1; r <= rounds; r++) {
      const w = po.weekStart + r - 1, fin = isFinal(w), games = [], next = [];
      for (let i = 0; i < slots.length; i += 2) {
        const a = slots[i], b = slots[i + 1];
        const g = { a, b, week: w, state: 'open', winner: null };
        if (a && !b) { g.bye = true; g.winner = a; }
        else if (b && !a) { g.bye = true; g.winner = b; }
        else if (a && b) {
          g.pa = pts(w, a.id); g.pb = pts(w, b.id);
          if (g.pa || g.pb) g.state = fin ? 'final' : 'live';
          if (fin) {
            if (g.pa && g.pb) g.winner = g.pa.v > g.pb.v ? a : g.pb.v > g.pa.v ? b : (a.seed < b.seed ? a : b);
            else g.missing = true;
          }
        }
        if (r === rounds - 1 && g.winner && a && b) losersSF.push(g.winner === a ? b : a);
        games.push(g); next.push(g.winner || null);
      }
      R.push({ r, w, name: roundName(r), games, fin });
      slots = next;
    }
    // Spiel um Platz 3 (Verlierer der Halbfinals, gleiche Woche wie das Finale)
    let third = null;
    if (rounds >= 2) {
      const w = po.weekStart + rounds - 1, fin = isFinal(w);
      const semis = R[rounds - 2].games;
      const lz = semis.map(g => g.winner && g.a && g.b ? (g.winner === g.a ? g.b : g.a) : null);
      third = { a: lz[0], b: lz[1], week: w, state: 'open', winner: null };
      if (third.a && third.b) {
        third.pa = pts(w, third.a.id); third.pb = pts(w, third.b.id);
        if (third.pa || third.pb) third.state = fin ? 'final' : 'live';
        if (fin && third.pa && third.pb) third.winner = third.pa.v > third.pb.v ? third.a : third.pb.v > third.pa.v ? third.b : (third.a.seed < third.b.seed ? third.a : third.b);
      }
    }
    const champ = R[rounds - 1].games[0].winner;
    return { stand, nT, seeds, R, third, champ, rounds, sched, regFinal: hasPts(regEnd) && isFinal(regEnd) };
  }
  // Für andere Seiten (Draft-Reihenfolge, Matchups, Startseite): Bracket ohne HTML
  const poOf = (league, data) => Object.assign({ teams: ((data.LEAGUE_INFO || {}).settings || {}).playoffTeams, weekStart: ((data.LEAGUE_INFO || {}).settings || {}).playoffWeekStart }, league.playoffs || {});
  // Alle Spiele einer Woche: [{ home, away, label }]. In den Playoffs gilt der Turnierbaum (mit
  // Rundenname, zuerst), dazu die übrigen Paarungen der Plattform ohne Teams aus dem Turnierbaum.
  // Steht die nächste Runde fest, die Plattform hat sie aber noch nicht angelegt, geht es trotzdem.
  function weekGames(league, data, season, week) {
    const plat = (((data.SCHEDULE || {})[season]) || {})[week] || [];
    const po = poOf(league, data);
    if (!po.weekStart || !po.teams || week < po.weekStart) return plat;
    const B = computeBracket(data, MFHFB.ui, season, po, po.weekStart - 1);
    const rd = B && B.regFinal && B.R.find(r => r.w === week); // vor dem Ende der Hauptrunde steht die Setzliste nicht fest
    if (!rd) return plat;
    const own = rd.games.filter(g => g.a && g.b).map(g => ({ a: g.a.id, b: g.b.id, label: rd.name }));
    if (B.third && B.third.week === week && B.third.a && B.third.b) own.push({ a: B.third.a.id, b: B.third.b.id, label: 'Spiel um Platz 3' });
    const inBracket = new Set(own.flatMap(g => [g.a, g.b]));
    return own.map(g => (plat.some(m => m.home === g.b && m.away === g.a) ? { home: g.b, away: g.a, label: g.label } : { home: g.a, away: g.b, label: g.label }))
      .concat(plat.filter(m => !inBracket.has(m.home) && !inBracket.has(m.away)));
  }
  MFHFB.playoffs = { compute: computeBracket, poOf, weekGames };
  function renderBracket(ctx, season, po, regEnd) {
    const { data, ui, league } = ctx, e = ui.esc;
    const team = ui.teamIndex(data.LEAGUE_TEAMS);
    const B = computeBracket(data, ui, season, po, regEnd);
    if (!B) return ui.empty('Playoffs', 'Zu wenige Teams für einen Turnierbaum.', '🏆');
    const { stand, nT, seeds, R, third, champ, sched } = B;
    const fmt = x => (Math.round(x * 100) / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const side = (x, p, g) => {
      if (!x) return `<div class="po-side tbd"><span class="po-seed"></span><span class="po-name muted">${g.bye ? 'Freilos' : 'offen'}</span><span class="po-pts"></span></div>`;
      const t = team(x.id), win = g.winner === x && !g.bye, lose = g.winner && g.winner !== x && !g.bye;
      return `<div class="po-side${win ? ' win' : ''}${lose ? ' lose' : ''}${x.id === league.myTeam ? ' me' : ''}"><span class="po-seed">${x.seed}</span><span class="po-name">${e(t.emoji || '')} ${e(t.name)}</span><span class="po-pts">${p ? fmt(p.v) + (p.manual ? '<sup title="von Hand eingetragen">✎</sup>' : '') : g.bye ? '' : '–'}</span></div>`;
    };
    const tag = g => g.bye ? '<span class="po-tag">Freilos</span>' : g.state === 'final' ? (g.missing ? '<span class="po-tag warn">Punkte fehlen</span>' : '<span class="po-tag done">Endstand</span>') : g.state === 'live' ? '<span class="po-tag live">● läuft</span>' : '<span class="po-tag">offen</span>';
    const gameHtml = g => `<div class="po-game${g.state === 'live' ? ' is-live' : ''}">${side(g.a, g.pa, g)}${side(g.b, g.pb, g)}<div class="po-meta">W${g.week} · ${tag(g)}</div></div>`;
    // Abgleich mit den Paarungen der Plattform
    const pairKey = (x, y) => [x, y].sort().join('|');
    const diffs = [];
    R.forEach(rd => {
      const plat = (sched[rd.w] || []).map(m => pairKey(m.home, m.away));
      if (!plat.length) return;
      rd.games.forEach(g => {
        if (!g.a || !g.b || g.bye) return;
        if (!plat.includes(pairKey(g.a.id, g.b.id))) {
          const other = id => { const m = (sched[rd.w] || []).find(x => x.home === id || x.away === id); return m ? (m.home === id ? m.away : m.home) : null; };
          diffs.push({ rd, g, oa: other(g.a.id), ob: other(g.b.id) });
        }
      });
    });
    const plat = league.platform || 'ESPN';
    const diffHtml = diffs.length ? `<div class="card po-warn"><b>⚠️ ${e(plat)} paart ${diffs.length === 1 ? 'ein Spiel' : diffs.length + ' Spiele'} anders.</b> ${e(plat)} kennt ${league.key === 'bwp' ? 'Woche 1 und 2 nicht und setzt deshalb anders' : 'eine andere Setzliste'}. Maßgeblich ist dieser Turnierbaum. Gewertet werden die Punkte jedes Teams in der Woche, egal gegen wen ${e(plat)} es gepaart hat.<ul>${diffs.map(d => `<li>${d.rd.name} (W${d.rd.w}): hier <b>${e(team(d.g.a.id).name)} – ${e(team(d.g.b.id).name)}</b>, bei ${e(plat)}: ${e(team(d.g.a.id).name)} – ${d.oa ? e(team(d.oa).name) : '?'} und ${e(team(d.g.b.id).name)} – ${d.ob ? e(team(d.ob).name) : '?'}</li>`).join('')}</ul></div>` : '';
    const missing = R.some(rd => rd.games.some(g => g.missing)) || (third && third.state === 'final' && (!third.pa || !third.pb));
    const cols = R.map(rd => `<div class="po-col"><div class="po-round">${rd.name}<span class="muted"> · W${rd.w}</span></div><div class="po-games">${rd.games.map(gameHtml).join('')}</div></div>`).join('');
    const champHtml = `<div class="po-col po-champ-col"><div class="po-round">Meister</div><div class="po-games"><div class="po-champ${champ ? '' : ' tbd'}">${champ ? `<div class="po-trophy">🏆</div><div class="po-cname">${e(team(champ.id).emoji || '')} ${e(team(champ.id).name)}</div><div class="muted">Setzplatz ${champ.seed} · ${e(team(champ.id).owner || '')}</div>` : '<div class="po-trophy">🏆</div><div class="muted">noch offen</div>'}</div></div></div>`;
    const thirdHtml = third && (third.a || third.b) ? `<div class="po-third"><div class="po-round">Spiel um Platz 3<span class="muted"> · W${third.week}</span></div>${gameHtml(third)}</div>` : '';
    const out = stand.slice(nT).map((r, i) => `${e(team(r.teamId).name)} <span class="muted">(${nT + i + 1}.)</span>`).join(', ');
    return `
      <div class="page-head"><h1>🏆 Playoffs ${e(season)}</h1>
        <div class="page-sub">Setzliste nach Woche ${regEnd} · Top ${nT} · ${R.map(rd => `${rd.name} W${rd.w}`).join(' · ')}</div></div>
      ${diffHtml}
      <section class="card po-card" data-share="Playoffs ${e(season)}" data-fs-fit="all"><div class="po-bracket">${cols}${champHtml}</div>${thirdHtml}</section>
      ${missing ? `<p class="explain">„Punkte fehlen“: Die Plattform hat für das Team in dieser Woche kein Spiel geführt. Die Punkte lassen sich in <code>${e(league.dataBase || '')}playoff-scores.js</code> von Hand eintragen.</p>` : ''}
      <details class="card sc-card"><summary class="sc-sum"><span class="sc-team">Setzliste</span><span class="muted">Stand nach Woche ${regEnd}</span></summary><div class="sc-body"><ol class="po-seeds">${seeds.map(x => `<li><b>${e(team(x.id).name)}</b> <span class="muted">${x.rec}</span></li>`).join('')}</ol>${out ? `<p class="muted">Nicht dabei: ${out}</p>` : ''}</div></details>
      <p class="explain">Gesetzt wird nach der Abschlusstabelle der Hauptrunde${po.tiebreak === 'h2h' ? ' (Gleichstand: direkter Vergleich, dann Punkte)' : ''}. Kein Neusetzen: Die Sieger rücken im Baum weiter. Bei Punktgleichheit gewinnt das besser gesetzte Team. Ein Spiel gilt als entschieden, wenn alle NFL-Spiele der Woche beendet sind.</p>`;
  }

  function render(ctx) {
    const { league, data, ui } = ctx;
    const e = ui.esc;
    const { season, weeks } = ui.seasonWeeks(data.WEEKLY_SCORES);
    if (!weeks.length) return ui.empty('Noch keine Saisondaten', 'Die Szenarien erscheinen gegen Ende der Hauptrunde.', '🔮');
    const li = (data.LEAGUE_INFO && data.LEAGUE_INFO.settings) || {};
    const po = Object.assign({ teams: li.playoffTeams, weekStart: li.playoffWeekStart }, league.playoffs || {});
    if (!po.weekStart || !po.teams) return ui.empty('Playoff-Format unbekannt', 'Für diese Liga ist kein Playoff-Start hinterlegt.', '🔮');
    const lastWeek = Math.min(weeks[weeks.length - 1], po.weekStart - 1);
    const left = po.weekStart - 1 - lastWeek;
    if (left <= 0) return renderBracket(ctx, season, po, po.weekStart - 1);
    if (ui.hasMedian(data.WEEKLY_SCORES, season)) return ui.empty('Median-Liga', 'Für Ligen mit Median-Spiel zeigt Sleeper die Playoff-Szenarien selbst (Liga → Playoff Scenarios).', '🔮');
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
      <p class="explain">Gerechnet wird mit allen Kombinationen aus Sieg und Niederlage der offenen Spiele. Gleichstand wie in den Standings: ${po.tiebreak === 'h2h' ? 'zuerst Siegquote im direkten Vergleich der punktgleichen Teams (bester bekommt den Platz, dann unter den übrigen neu), bei gleicher Quote ' : ''}erzielte Punkte. Beim Punkte-Tiebreak gilt der aktuelle Punktestand; liegen die Teams höchstens ${PF_CLOSE_PER_WEEK * Math.max(1, left)} Punkte auseinander, steht ⚖️ dabei: Dann zählt, wer in den letzten Wochen mehr Punkte holt. Die Prozentzahl zählt jede Kombination gleich – echte Siegchancen fließen nicht ein.</p>`;
  }

  MFHFB.pages.register({
    id: 'scenarios',
    section: 'standings',
    label: 'Playoff-Szenarien',
    icon: '🔮',
    applies: { scoring: ['points'] },
    data: ['teams', 'weekly-scores', 'schedule', '?league-info', '?playoff-scores', '?sport:matchup-advantage'],
    render,
  });
})();
