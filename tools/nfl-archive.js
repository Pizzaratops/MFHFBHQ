// ============================================================
//  Foodball-Historie aus dem ESPN-Archiv (12.12.2026)
//  Datenquelle: leagues/bwp/data/history-archive.js (HISTORY_ARCHIVE,
//  Workflow "BWP Archiv-Sync") + laufende Saison aus WEEKLY_SCORES.
//  Franchises = ESPN-Manager-IDs (übersteht jede Umbenennung).
//  Wird von tools/nfl-league.js (League History) als Reiter genutzt:
//  Ewige Tabelle · Rekorde · Hall of Shame · H2H · Draft · Lineup-IQ.
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.nflArchive = (function () {
  const POS = { 1: 'QB', 2: 'RB', 3: 'WR', 4: 'TE', 5: 'K', 16: 'D/ST' };
  const BLOWOUT = 50;

  // ---------- Modell ----------
  const cacheKey = new WeakMap();
  function model(ctx) {
    const { data, ui } = ctx;
    const A = data.HISTORY_ARCHIVE;
    if (!A) return null;
    if (cacheKey.has(A)) return cacheKey.get(A);
    const team = ui.teamIndex(data.LEAGUE_TEAMS);
    const curByTeam = {}; Object.entries(A.current || {}).forEach(([m, t]) => { if (t) curByTeam[t] = m; });
    const years = Object.keys(A.seasons).map(Number).sort((a, b) => a - b);
    const mgr = {}; // memberId -> franchise
    const M = id => mgr[id] || (mgr[id] = { id, names: {}, seasons: [], cur: (A.current || {})[id] || null });
    const games = []; // {y, w, a, b, pa, pb, kind: 'reg'|'po'|'cons'}
    const seasonRows = []; // je Manager-Saison
    years.forEach(y => {
      const S = A.seasons[y];
      const own = {}; S.teams.forEach(t => { own[t.id] = t.owner; M(t.owner).names[y] = t.name; });
      const reg = S.settings.regWeeks;
      S.games.forEach(g => {
        const kind = g[5] === 'NONE' ? 'reg' : g[5] === 'WINNERS_BRACKET' ? 'po' : 'cons';
        if (!own[g[1]] || !own[g[2]]) return;
        if (g[3] === 0 && g[4] === 0) return;
        games.push({ y, w: g[0], a: own[g[1]], b: own[g[2]], pa: g[3], pb: g[4], kind, tA: g[1], tB: g[2] });
      });
      S.teams.forEach(t => {
        const row = { y, m: t.owner, team: t.id, name: t.name, w: t.w, l: t.l, t: t.t, pf: t.pf, pa: t.pa, seed: t.seed, final: t.final, n: S.teams.length, po: S.settings.playoffTeams, live: false, poLive: !!S.live };
        seasonRows.push(row); M(t.owner).seasons.push(row);
      });
    });
    // Laufende Saison aus WEEKLY_SCORES (nur Hauptrunde, live)
    const W = data.WEEKLY_SCORES || {};
    const liveY = Object.keys(W).map(Number).filter(y => !A.seasons[y]).sort().pop();
    if (liveY) {
      const seen = new Set();
      const st = {};
      const regEnd = ui.regEnd(ctx.league, data); // Playoff-Wochen stehen auch in WEEKLY_SCORES
      Object.entries(W[liveY]).filter(([w]) => +w <= regEnd).forEach(([w, list]) => list.forEach(r => {
        const a = curByTeam[r.teamId], b = curByTeam[r.opponentId];
        if (!a) return;
        const s = st[a] || (st[a] = { w: 0, l: 0, t: 0, pf: 0, pa: 0 });
        s.pf += r.points; s.pa += r.opponentPoints;
        if (r.points > r.opponentPoints) s.w++; else if (r.points < r.opponentPoints) s.l++; else s.t++;
        const k = [liveY, w, ...[r.teamId, r.opponentId].sort()].join('|');
        if (!b || seen.has(k)) return; seen.add(k);
        games.push({ y: liveY, w: +w, a, b, pa: r.points, pb: r.opponentPoints, kind: 'reg', live: true });
      }));
      Object.entries(st).forEach(([m, s]) => {
        M(m).names[liveY] = team(A.current[m]).name;
        const row = { y: liveY, m, name: team(A.current[m]).name, ...s, pf: Math.round(s.pf * 100) / 100, pa: Math.round(s.pa * 100) / 100, live: true, n: Object.keys(st).length };
        seasonRows.push(row); M(m).seasons.push(row);
      });
      years.push(liveY);
    }
    // Anzeige-Name je Franchise
    Object.values(mgr).forEach(f => {
      const ys = Object.keys(f.names).map(Number).sort((a, b) => b - a);
      const t = f.cur ? team(f.cur) : null;
      const mm = (A.managers || {})[f.id] || {};
      f.person = [mm.first, mm.last ? mm.last + '.' : ''].filter(Boolean).join(' ');
      f.label = t ? t.name : (f.names[ys[0]] || f.person || '?');
      f.emoji = t ? (t.emoji || '') : '👻';
      f.active = !!t;
      f.lastName = f.names[ys[0]];
    });
    const out = { A, years, liveY, mgr, games, seasonRows };
    cacheKey.set(A, out);
    return out;
  }

  const fmt = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = x => (x * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' %';
  function fCell(ui, f, sub) {
    const e = ui.esc;
    return `<span class="team-cell"><span class="team-emoji">${e(f.emoji)}</span><span class="team-name">${e(f.label)}${f.active ? '' : ' <small class="muted">(ehemalig)</small>'}${sub ? `<small class="muted ah-sub">${sub}</small>` : ''}</span></span>`;
  }
  const nameIn = (m, f, y) => { const n = f.names[y]; return n && n !== f.label ? ` <small class="muted">als ${MFHFB.ui.esc(n)}</small>` : ''; };

  // ---------- Ewige Tabelle ----------
  function alltime(ctx, m) {
    const { ui } = ctx; const e = ui.esc;
    const rows = Object.values(m.mgr).map(f => {
      const r = { f, w: 0, l: 0, t: 0, pf: 0, pa: 0, g: 0, pw: 0, pl: 0, ap: 0, apg: 0, xw: 0 };
      m.games.forEach(g => {
        const side = g.a === f.id ? [g.pa, g.pb] : g.b === f.id ? [g.pb, g.pa] : null;
        if (!side) return;
        if (g.kind === 'reg') {
          r.g++; r.pf += side[0]; r.pa += side[1];
          if (side[0] > side[1]) r.w++; else if (side[0] < side[1]) r.l++; else r.t++;
        } else if (g.kind === 'po') { if (side[0] > side[1]) r.pw++; else r.pl++; }
      });
      // All-Play je Hauptrunden-Woche
      const byWeek = {};
      m.games.filter(g => g.kind === 'reg').forEach(g => { const k = g.y + '|' + g.w; (byWeek[k] = byWeek[k] || []).push([g.a, g.pa], [g.b, g.pb]); });
      Object.values(byWeek).forEach(list => {
        const me = list.find(x => x[0] === f.id); if (!me) return;
        const others = list.filter(x => x[0] !== f.id);
        const beat = others.filter(x => x[1] < me[1]).length + others.filter(x => x[1] === me[1]).length / 2;
        r.ap += beat; r.apg += others.length; r.xw += beat / others.length;
      });
      const done = f.seasons.filter(s => !s.live);
      r.seasons = f.seasons.length;
      r.titles = done.filter(s => s.final === 1).map(s => s.y);
      r.finals = done.filter(s => s.final && s.final <= 2).length;
      r.poApps = done.filter(s => s.seed && s.seed <= s.po).length;
      r.last = done.filter(s => s.seed === s.n).length;
      r.best = done.length ? Math.min(...done.map(s => s.final || 99)) : null;
      r.pct = r.g ? (r.w + r.t / 2) / r.g : 0;
      r.luck = r.w + r.t / 2 - r.xw;
      return r;
    }).filter(r => r.g).sort((a, b) => ((b.g >= 26) - (a.g >= 26)) || b.pct - a.pct);
    const yrs = m.years;
    return `
      <div class="page-sub explain" style="margin-bottom:10px">Alle Hauptrunden-Spiele ${yrs[0]}–${yrs[yrs.length - 1]}${m.liveY ? ` (${m.liveY} läuft)` : ''}, je Manager über alle Teamnamen hinweg. Playoffs separat.${Object.values(m.A.seasons).some(S => S.settings.median) ? ' <b>Nur Head-to-Head, ohne Median-Spiel</b> (die Tabelle der Liga zählt beides, deshalb weicht die Bilanz ab).' : ''} Manager mit weniger als zwei Saisons stehen unten. <b>Glück</b> = echte Siege minus erwartete Siege (All-Play: jede Woche gegen alle).</div>
      <div class="table-wrap"><table class="table compact ah-table">
        <thead><tr><th>#</th><th>Manager</th><th class="num" title="Saisons">S</th><th class="num">W-L-T</th><th class="num">Sieg-%</th><th class="num">Ø PF</th><th class="num">Ø PA</th><th class="num" title="All-Play-Siegquote">All-Play</th><th class="num" title="Siege minus erwartete Siege">Glück</th><th class="num" title="Playoff-Teilnahmen">PO</th><th class="num" title="Playoff-Bilanz">PO W-L</th><th class="num" title="Finals">Finals</th><th class="num">🏆</th><th class="num" title="Letzter nach der Hauptrunde">🥄</th></tr></thead>
        <tbody>${rows.map((r, i) => `<tr>
          <td class="num">${i + 1}</td><td>${fCell(ui, r.f, r.f.person ? e(r.f.person) : '')}</td>
          <td class="num">${r.seasons}</td>
          <td class="num" data-sort-value="${r.w + r.t / 2}">${r.w}-${r.l}${r.t ? '-' + r.t : ''}</td>
          <td class="num strong" data-sort-value="${r.pct}">${pct(r.pct)}</td>
          <td class="num" data-sort-value="${r.pf / r.g}">${fmt(r.pf / r.g)}</td>
          <td class="num" data-sort-value="${r.pa / r.g}">${fmt(r.pa / r.g)}</td>
          <td class="num" data-sort-value="${r.ap / r.apg}">${pct(r.ap / r.apg)}</td>
          <td class="num ${r.luck >= 0 ? 'up' : 'down'}" data-sort-value="${r.luck}">${r.luck >= 0 ? '+' : ''}${fmt(r.luck)}</td>
          <td class="num">${r.poApps}</td>
          <td class="num" data-sort-value="${r.pw}">${r.pw}-${r.pl}</td>
          <td class="num">${r.finals}</td>
          <td class="num" data-sort-value="${r.titles.length}" title="${r.titles.join(', ')}">${'🏆'.repeat(r.titles.length)}</td>
          <td class="num">${r.last || ''}</td></tr>`).join('')}</tbody>
      </table></div>
      ${seasonGrid(ctx, m)}`;
  }

  // Platzierungen je Saison (Endplatz nach Playoffs, Hauptrunde im Tooltip)
  function seasonGrid(ctx, m) {
    const { ui } = ctx; const e = ui.esc;
    const ys = m.years.filter(y => y !== m.liveY);
    const fs = Object.values(m.mgr).filter(f => f.seasons.some(s => !s.live)).sort((a, b) => (b.active - a.active) || a.label.localeCompare(b.label));
    return `<h2 class="group-title">🗓️ Endplatzierung je Saison</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Endplatz nach den Playoffs (${e(m.A.source || 'ESPN')}; ⏳ = Playoffs laufen noch). Tooltip: Hauptrunden-Platz, Bilanz und Teamname im jeweiligen Jahr.</div>
      <div class="table-wrap"><table class="table compact ah-grid">
        <thead><tr><th>Manager</th>${ys.map(y => `<th class="num">${y}</th>`).join('')}</tr></thead>
        <tbody>${fs.map(f => `<tr><td>${fCell(ui, f)}</td>${ys.map(y => { const s = f.seasons.find(x => x.y === y); if (!s) return '<td class="num muted">–</td>'; const c = s.final === 1 ? 'ah-gold' : s.final === 2 ? 'ah-silver' : s.final === 3 ? 'ah-bronze' : s.seed === s.n ? 'ah-spoon' : ''; return `<td class="num ${c}" data-sort-value="${s.final || 99}" title="${e(s.name)} · Hauptrunde Platz ${s.seed} · ${s.w}-${s.l}${s.t ? '-' + s.t : ''}${s.poLive ? ' · Playoffs laufen' : ''}">${s.final === 1 ? '🏆' : s.final || (s.poLive ? '⏳' : '?')}</td>`; }).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
  }

  // ---------- Rekorde ----------
  function records(ctx, m) {
    const { ui } = ctx; const e = ui.esc;
    const F = id => m.mgr[id];
    const label = (id, y) => `${e(F(id).emoji)} ${e(F(id).names[y] || F(id).label)}`;
    const scores = [];
    m.games.filter(g => g.kind !== 'cons').forEach(g => { scores.push({ y: g.y, w: g.w, m: g.a, p: g.pa, o: g.b, op: g.pb, kind: g.kind }); scores.push({ y: g.y, w: g.w, m: g.b, p: g.pb, o: g.a, op: g.pa, kind: g.kind }); });
    const wk = s => `${s.y} W${s.w}${s.kind === 'po' ? ' (Playoffs)' : ''}`;
    const top = (list, n = 10) => list.slice(0, n);
    const tbl = (title, list, cols) => `<div class="card ah-rec"><h3>${title}</h3><table class="table compact"><tbody>${list.map((s, i) => `<tr><td class="num muted">${i + 1}</td>${cols(s)}</tr>`).join('')}</tbody></table></div>`;
    const hi = top(scores.slice().sort((a, b) => b.p - a.p));
    const lo = top(scores.slice().sort((a, b) => a.p - b.p));
    const blow = top(scores.filter(s => s.p > s.op).sort((a, b) => (b.p - b.op) - (a.p - a.op)));
    const close = top(scores.filter(s => s.p > s.op).sort((a, b) => (a.p - a.op) - (b.p - b.op)));
    const hiLoss = top(scores.filter(s => s.p < s.op).sort((a, b) => b.p - a.p));
    const loWin = top(scores.filter(s => s.p > s.op).sort((a, b) => a.p - b.p));
    const ss = m.seasonRows.filter(s => !s.live);
    const bestSeason = top(ss.slice().sort((a, b) => (b.w - a.w) || (b.pf - a.pf)), 5);
    const mostPf = top(ss.slice().sort((a, b) => (b.pf / (b.w + b.l + (b.t || 0))) - (a.pf / (a.w + a.l + (a.t || 0)))), 5);
    // Serien (Hauptrunde, saisonübergreifend)
    const streaks = [];
    Object.values(m.mgr).forEach(f => {
      const gs = m.games.filter(g => g.kind === 'reg' && (g.a === f.id || g.b === f.id)).sort((a, b) => a.y - b.y || a.w - b.w);
      let cur = 0, typ = '', start = null;
      gs.forEach((g, i) => {
        const me = g.a === f.id ? g.pa : g.pb, op = g.a === f.id ? g.pb : g.pa;
        const t = me > op ? 'W' : me < op ? 'L' : 'T';
        if (t === typ) cur++; else { if (cur >= 5) streaks.push({ f, typ, n: cur, from: start, to: gs[i - 1] }); typ = t; cur = 1; start = g; }
        if (i === gs.length - 1 && cur >= 5) streaks.push({ f, typ, n: cur, from: start, to: g, open: true });
      });
    });
    const sW = top(streaks.filter(s => s.typ === 'W').sort((a, b) => b.n - a.n), 5);
    const sL = top(streaks.filter(s => s.typ === 'L').sort((a, b) => b.n - a.n), 5);
    const stTxt = s => `${s.from.y} W${s.from.w} – ${s.to.y} W${s.to.w}${s.open ? ' <b>(läuft)</b>' : ''}`;
    return `<div class="ah-recs">
      ${tbl('🔥 Höchste Scores', hi, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${fmt(s.p, 2)}</td><td class="muted">${wk(s)}</td>`)}
      ${tbl('🧊 Niedrigste Scores', lo, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${fmt(s.p, 2)}</td><td class="muted">${wk(s)}</td>`)}
      ${tbl('💥 Höchste Siege', blow, s => `<td>${label(s.m, s.y)} <small class="muted">vs ${label(s.o, s.y)}</small></td><td class="num strong">+${fmt(s.p - s.op)}</td><td class="muted">${wk(s)}</td>`)}
      ${tbl('🪶 Knappste Spiele', close, s => `<td>${label(s.m, s.y)} <small class="muted">vs ${label(s.o, s.y)}</small></td><td class="num strong">+${fmt(s.p - s.op, 2)}</td><td class="muted">${wk(s)}</td>`)}
      ${tbl('😭 Höchste Niederlagen-Scores', hiLoss, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${fmt(s.p, 2)}</td><td class="muted">${wk(s)} · ${fmt(s.op, 2)} kassiert</td>`)}
      ${tbl('🍀 Billigste Siege', loWin, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${fmt(s.p, 2)}</td><td class="muted">${wk(s)} · Gegner ${fmt(s.op, 2)}</td>`)}
      ${tbl('👑 Beste Hauptrunden', bestSeason, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${s.w}-${s.l}${s.t ? '-' + s.t : ''}</td><td class="muted">${s.y}${s.final === 1 ? ' · 🏆' : s.final ? ` · Endplatz ${s.final}` : ''}</td>`)}
      ${tbl('📈 Meiste Punkte pro Spiel (Saison)', mostPf, s => `<td>${label(s.m, s.y)}</td><td class="num strong">${fmt(s.pf / (s.w + s.l + (s.t || 0)))}</td><td class="muted">${s.y}${s.final === 1 ? ' · 🏆' : ''}</td>`)}
      ${tbl('🚀 Längste Siegesserien', sW, s => `<td>${fCell(ui, s.f)}</td><td class="num strong">${s.n}</td><td class="muted">${stTxt(s)}</td>`)}
      ${tbl('🕳️ Längste Niederlagenserien', sL, s => `<td>${fCell(ui, s.f)}</td><td class="num strong">${s.n}</td><td class="muted">${stTxt(s)}</td>`)}
    </div><div class="page-sub explain">Scores aus Hauptrunde und Playoffs, ohne Platzierungsspiele. Serien: nur Hauptrunde, über Saisongrenzen hinweg.</div>`;
  }

  // ---------- Hall of Shame ----------
  function shame(ctx, m) {
    const { ui } = ctx; const e = ui.esc;
    const byWeek = {};
    m.games.filter(g => g.kind === 'reg').forEach(g => { const k = g.y + '|' + g.w; (byWeek[k] = byWeek[k] || []).push([g.a, g.pa, g.pb], [g.b, g.pb, g.pa]); });
    const r = {};
    const R = id => r[id] || (r[id] = { f: m.mgr[id], low: 0, high: 0, blown: 0, bad: 0, games: 0, tf: [] });
    Object.values(byWeek).forEach(list => {
      const sorted = list.slice().sort((a, b) => a[1] - b[1]);
      R(sorted[0][0]).low++; R(sorted[sorted.length - 1][0]).high++;
      list.forEach(([id, p, op]) => {
        R(id).games++;
        if (op - p >= BLOWOUT) R(id).blown++;
        // Pech: verloren, obwohl zweithöchster Score der Woche
        if (p < op && sorted.length > 2 && p >= sorted[sorted.length - 2][1]) R(id).bad++;
      });
    });
    // Total Failure: meiste Punkte der Hauptrunde, aber keine Playoffs
    m.years.filter(y => y !== m.liveY).forEach(y => {
      const ss = m.seasonRows.filter(s => s.y === y);
      const top = ss.slice().sort((a, b) => b.pf - a.pf)[0];
      if (top && top.seed > top.po) R(top.m).tf.push(y);
    });
    m.seasonRows.filter(s => !s.live && s.seed === s.n).forEach(s => { (R(s.m).spoon = R(s.m).spoon || []).push(s.y); });
    const rows = Object.values(r).filter(x => x.games).sort((a, b) => b.low - a.low || b.blown - a.blown);
    return `
      <div class="page-sub explain" style="margin-bottom:10px">Nur Hauptrunde. <b>Klatsche</b> = mit ${BLOWOUT}+ Punkten verloren. <b>Pech</b> = verloren, obwohl zweitbester Score der Woche. <b>Total Failure</b> = meiste Punkte der Saison, aber keine Playoffs.</div>
      <div class="table-wrap"><table class="table compact">
        <thead><tr><th>Manager</th><th class="num">Spiele</th><th class="num" title="Wochen als schlechtester Score der Liga">🧊 Wochen-Letzter</th><th class="num" title="Wochen als bester Score der Liga">🔥 Wochen-Bester</th><th class="num">💥 Klatschen</th><th class="num">😭 Pech</th><th class="num">🥄 Letzter</th><th>🤡 Total Failure</th></tr></thead>
        <tbody>${rows.map(x => `<tr><td>${fCell(ui, x.f)}</td><td class="num">${x.games}</td>
          <td class="num strong" data-sort-value="${x.low}">${x.low} <small class="muted">(${pct(x.low / x.games)})</small></td>
          <td class="num" data-sort-value="${x.high}">${x.high}</td>
          <td class="num" data-sort-value="${x.blown}">${x.blown}</td>
          <td class="num">${x.bad}</td>
          <td class="num" data-sort-value="${(x.spoon || []).length}" title="${(x.spoon || []).join(', ')}">${(x.spoon || []).join(', ')}</td>
          <td>${x.tf.join(', ')}</td></tr>`).join('')}</tbody>
      </table></div>`;
  }

  // ---------- H2H ----------
  function h2h(ctx, m, st) {
    const { ui } = ctx; const e = ui.esc;
    const incl = st.h2hPo ? ['reg', 'po'] : ['reg'];
    const fs = Object.values(m.mgr).filter(f => f.active).sort((a, b) => a.label.localeCompare(b.label));
    const rec = {};
    m.games.filter(g => incl.includes(g.kind)).forEach(g => {
      [[g.a, g.b, g.pa, g.pb], [g.b, g.a, g.pb, g.pa]].forEach(([x, y, p, o]) => {
        const k = x + '|' + y, c = rec[k] || (rec[k] = { w: 0, l: 0, t: 0, pf: 0, pa: 0 });
        c.pf += p; c.pa += o; if (p > o) c.w++; else if (p < o) c.l++; else c.t++;
      });
    });
    const cell = (a, b) => {
      if (a.id === b.id) return '<td class="ah-self"></td>';
      const c = rec[a.id + '|' + b.id];
      if (!c) return '<td class="num muted">–</td>';
      const n = c.w + c.l + c.t, p = (c.w + c.t / 2) / n;
      const cls = p > 0.5 ? 'ah-w' : p < 0.5 ? 'ah-l' : '';
      return `<td class="num ${cls}" style="--p:${Math.abs(p - 0.5) * 2}" title="${e(a.label)} vs ${e(b.label)}: ${c.w}-${c.l}${c.t ? '-' + c.t : ''} · Ø ${fmt(c.pf / n)} : ${fmt(c.pa / n)}" data-sort-value="${p}">${c.w}-${c.l}${c.t ? '-' + c.t : ''}</td>`;
    };
    // Lieblings-/Angstgegner (min. 4 Spiele)
    const fav = fs.map(a => {
      const opp = fs.filter(b => b !== a).map(b => ({ b, c: rec[a.id + '|' + b.id] })).filter(x => x.c && x.c.w + x.c.l + x.c.t >= 4).map(x => ({ ...x, p: (x.c.w + x.c.t / 2) / (x.c.w + x.c.l + x.c.t) }));
      if (!opp.length) return '';
      const best = opp.slice().sort((x, y) => y.p - x.p || (y.c.w - x.c.w))[0], worst = opp.slice().sort((x, y) => x.p - y.p || (y.c.l - x.c.l))[0];
      return `<tr><td>${fCell(ui, a)}</td><td>${e(best.b.emoji)} ${e(best.b.label)} <b>${best.c.w}-${best.c.l}</b></td><td>${e(worst.b.emoji)} ${e(worst.b.label)} <b>${worst.c.w}-${worst.c.l}</b></td></tr>`;
    }).join('');
    return `
      <div class="ah-toolbar"><div class="seg" role="group"><button type="button" class="seg-btn${st.h2hPo ? '' : ' active'}" data-h2hpo="0">Nur Hauptrunde</button><button type="button" class="seg-btn${st.h2hPo ? ' active' : ''}" data-h2hpo="1">Mit Playoffs</button></div></div>
      <div class="page-sub explain" style="margin:6px 0 10px">Zeile gegen Spalte, alle Jahre. Grün = positive Bilanz. Tooltip: Ø Punkte. Nur aktuelle Manager.</div>
      <div class="table-wrap"><table class="table compact ah-h2h">
        <thead><tr><th></th>${fs.map(b => `<th class="num" title="${e(b.label)}">${e(b.emoji)}</th>`).join('')}</tr></thead>
        <tbody>${fs.map(a => `<tr><td>${fCell(ui, a)}</td>${fs.map(b => cell(a, b)).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <h2 class="group-title">❤️ Lieblings- und 😱 Angstgegner</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Mindestens 4 Duelle.</div>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>Manager</th><th>❤️ Lieblingsgegner</th><th>😱 Angstgegner</th></tr></thead><tbody>${fav}</tbody></table></div>`;
  }

  // ---------- Draft ----------
  function draft(ctx, m, st) {
    const { ui } = ctx; const e = ui.esc;
    const A = m.A;
    const ys = m.years.filter(y => A.seasons[y]);
    const lastY = ys[ys.length - 1];
    const maxR = st.draftRounds || 5;
    // Tendenzen: Positionsanteil je Manager in den Runden 1..maxR (ohne Keeper), jüngere Saisons stärker
    const T = {};
    ys.forEach(y => {
      const S = A.seasons[y]; const own = {}; S.teams.forEach(t => { own[t.id] = t.owner; });
      const wgt = Math.pow(0.75, lastY - y);
      S.draft.forEach(([pk, rd, tm, pid, kp]) => {
        if (kp || rd > maxR) return;
        const pos = POS[(S.players[pid] || [])[1]] || '?';
        const t = T[own[tm]] || (T[own[tm]] = { n: 0, pos: {}, first: {}, picks: 0 });
        t.n += wgt; t.picks++; t.pos[pos] = (t.pos[pos] || 0) + wgt;
        const f = t.first[y] || (t.first[y] = {}); if (f[pos] == null) f[pos] = rd;
      });
    });
    const posList = ['QB', 'RB', 'WR', 'TE'];
    const fs = Object.values(m.mgr).filter(f => f.active && T[f.id]).sort((a, b) => a.label.localeCompare(b.label));
    const avgFirst = (t, p) => { const v = Object.values(t.first).map(f => f[p]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
    const tend = `<div class="table-wrap"><table class="table compact ah-draft">
      <thead><tr><th>Manager</th>${posList.map(p => `<th class="num">${p}-Anteil</th>`).join('')}<th class="num" title="Ø Runde des ersten RB">1. RB</th><th class="num" title="Ø Runde des ersten WR">1. WR</th><th class="num" title="Ø Runde des ersten QB">1. QB</th><th class="num" title="Ø Runde des ersten TE">1. TE</th><th class="num">Picks</th></tr></thead>
      <tbody>${fs.map(f => { const t = T[f.id]; return `<tr><td>${fCell(ui, f)}</td>${posList.map(p => { const v = (t.pos[p] || 0) / t.n; return `<td class="num" data-sort-value="${v}"><span class="ah-bar" style="--w:${Math.round(v * 100)}%"></span>${Math.round(v * 100)} %</td>`; }).join('')}${posList.map(p => p).sort((a, b) => ['RB', 'WR', 'QB', 'TE'].indexOf(a) - ['RB', 'WR', 'QB', 'TE'].indexOf(b)).map(p => { const v = avgFirst(t, p); return `<td class="num" data-sort-value="${v == null ? 99 : v}">${v == null ? '–' : fmt(v)}</td>`; }).join('')}<td class="num">${t.picks}</td></tr>`; }).join('')}</tbody></table></div>`;

    // Bilanz je Draft-Position (Startplatz Runde 1)
    const slot = {};
    ys.forEach(y => {
      const S = A.seasons[y];
      S.draft.filter(p => p[1] === 1).forEach(p => {
        const tm = S.teams.find(t => t.id === p[2]); if (!tm) return;
        const pos = p[0];
        const s = slot[pos] || (slot[pos] = { n: 0, w: 0, l: 0, t: 0, titles: [], fin: [] });
        s.n++; s.w += tm.w; s.l += tm.l; s.t += tm.t || 0; s.fin.push(tm.final); if (tm.final === 1) s.titles.push(y);
      });
    });
    const slotRows = Object.entries(slot).sort((a, b) => a[0] - b[0]).map(([p, s]) => `<tr><td class="num strong">${p}</td><td class="num">${s.n}</td><td class="num" data-sort-value="${(s.w + s.t / 2) / (s.w + s.l + s.t)}">${s.w}-${s.l} <small class="muted">(${pct((s.w + s.t / 2) / (s.w + s.l + s.t))})</small></td><td class="num">${fmt(s.fin.reduce((a, b) => a + (b || 0), 0) / s.n)}</td><td>${'🏆'.repeat(s.titles.length)} <small class="muted">${s.titles.join(', ')}</small></td></tr>`).join('');

    // Draft-Bewertung (nur wenn Saisonpunkte vorhanden): Punkte über/unter Positions-Erwartung am Pick
    const hits = [], busts = [];
    let haveSeason = false;
    ys.forEach(y => {
      const S = A.seasons[y]; const own = {}; S.teams.forEach(t => { own[t.id] = t.owner; });
      const picks = S.draft.filter(p => !p[4]).map(p => ({ y, pk: p[0], rd: p[1], m: own[p[2]], pid: p[3], pos: POS[(S.players[p[3]] || [])[1]] || '?', pts: ((S.season || {})[p[3]] || [])[0] }));
      if (!picks.some(p => p.pts)) return;
      haveSeason = true;
      // Erwartung: Ø Punkte der gleichen Position in derselben Runde (±1)
      picks.forEach(p => {
        if (p.pts == null || p.rd > 8) return;
        const peers = picks.filter(q => q.pos === p.pos && Math.abs(q.rd - p.rd) <= 1 && q.pts != null);
        const exp = peers.reduce((a, q) => a + q.pts, 0) / peers.length;
        p.val = p.pts - exp;
        (p.val > 0 ? hits : busts).push(p);
      });
    });
    const pName = p => { const S = A.seasons[p.y]; return e(((S.players[p.pid] || [])[0]) || String(p.pid)); };
    const evalTbl = (title, list) => `<div class="card ah-rec"><h3>${title}</h3><table class="table compact"><tbody>${list.map((p, i) => `<tr><td class="num muted">${i + 1}</td><td>${pName(p)} <small class="muted">${p.pos} · ${p.y} Pick ${p.pk}</small></td><td>${e(m.mgr[p.m].emoji)} ${e(m.mgr[p.m].names[p.y] || m.mgr[p.m].label)}</td><td class="num strong">${p.val >= 0 ? '+' : ''}${fmt(p.val, 0)}</td></tr>`).join('')}</tbody></table></div>`;
    const pv = pickValues(A, ys);
    const card = {}; pv.forEach(p => { const k = p.m + '|' + p.y; card[k] = (card[k] || 0) + p.val; });
    const cardYs = [...new Set(pv.map(p => p.y))].sort();
    const cardFs = Object.values(m.mgr).filter(f => cardYs.some(y => card[f.id + '|' + y] != null)).sort((a, b) => (b.active - a.active) || a.label.localeCompare(b.label));
    const cardHtml = cardYs.length ? `<h2 class="group-title">📝 Draft-Zeugnis</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Summe der Pick-Bewertungen (Runden 1–8, ohne Keeper) je Manager und Draft: Punkte über bzw. unter dem, was die gleiche Position in der gleichen Runde im Schnitt brachte.</div>
      <div class="table-wrap"><table class="table compact ah-grid"><thead><tr><th>Manager</th>${cardYs.map(y => `<th class="num">${y}</th>`).join('')}<th class="num">Ø</th></tr></thead><tbody>${cardFs.map(f => { const v = cardYs.map(y => card[f.id + '|' + y]); const ok = v.filter(x => x != null); const avg = ok.reduce((a, b) => a + b, 0) / ok.length; return `<tr><td>${fCell(ui, f)}</td>${v.map(x => x == null ? '<td class="num muted">–</td>' : `<td class="num ${x >= 0 ? 'ah-up' : 'ah-down'}" data-sort-value="${x}">${x >= 0 ? '+' : ''}${fmt(x, 0)}</td>`).join('')}<td class="num strong" data-sort-value="${avg}">${avg >= 0 ? '+' : ''}${fmt(avg, 0)}</td></tr>`; }).join('')}</tbody></table></div>` : '';
    const evalHtml = haveSeason ? `<h2 class="group-title">💎 Steals und 💀 Busts</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Saisonpunkte des Spielers minus Ø der gleichen Position in derselben Draft-Runde (±1). Ohne Keeper, Runden 1–8.</div>
      <div class="ah-recs">${evalTbl('💎 Größte Steals', hits.sort((a, b) => b.val - a.val).slice(0, 15))}${evalTbl('💀 Größte Busts', busts.sort((a, b) => a.val - b.val).slice(0, 15))}</div>`
      : `<div class="note">Steals & Busts folgen, sobald der Archiv-Sync die Saisonpunkte der gedrafteten Spieler geladen hat.</div>`;

    return `
      <div class="ah-toolbar"><span class="muted">Runden:</span> <div class="seg" role="group">${[3, 5, 8].map(n => `<button type="button" class="seg-btn${maxR === n ? ' active' : ''}" data-draftr="${n}">1–${n}</button>`).join('')}</div></div>
      <h2 class="group-title">🎯 Draft-Tendenzen</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Positionsanteile der Picks in den Runden 1–${maxR}, ohne Keeper. Jüngere Drafts zählen mehr (je Jahr ×0,75). Ab 2027 sind nur die Runden 1–5 frei: Daran sieht man, wer vor deinem nächsten Pick wahrscheinlich welche Position nimmt.</div>
      ${tend}
      ${evalHtml}
      ${cardHtml}
      <h2 class="group-title">🎲 Bilanz je Draft-Position</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Hauptrunden-Bilanz und Ø Endplatz der Teams je Startplatz in Runde 1.</div>
      <div class="table-wrap"><table class="table compact"><thead><tr><th class="num">Pick</th><th class="num">Saisons</th><th class="num">Bilanz</th><th class="num">Ø Endplatz</th><th>Titel</th></tr></thead><tbody>${slotRows}</tbody></table></div>`;
  }

  // ---------- Lineup-IQ ----------
  function lineup(ctx, m) {
    const { ui } = ctx; const e = ui.esc;
    const A = m.A;
    const r = {};
    const R = id => r[id] || (r[id] = { f: m.mgr[id], n: 0, act: 0, opt: 0, proj: 0, lostLine: [], wonLuck: 0, perfect: 0 });
    Object.entries(A.seasons).forEach(([y, S]) => {
      const own = {}; S.teams.forEach(t => { own[t.id] = t.owner; });
      const kinds = {}; S.games.forEach(g => { const k = g[5] === 'NONE' ? 'reg' : g[5] === 'WINNERS_BRACKET' ? 'po' : 'cons'; kinds[g[0] + '|' + g[1]] = k; kinds[g[0] + '|' + g[2]] = k; });
      const opp = {}; S.games.forEach(g => { opp[g[0] + '|' + g[1]] = g[2]; opp[g[0] + '|' + g[2]] = g[1]; });
      Object.entries(S.weeks).forEach(([w, teams]) => Object.entries(teams).forEach(([tid, v]) => {
        if (kinds[w + '|' + tid] === 'cons' || !own[tid]) return;
        const [act, opt, projPick, , op] = v;
        if (!act && !opt) return;
        const x = R(own[tid]);
        x.n++; x.act += act; x.opt += opt; x.proj += projPick;
        if (opt - act < 0.01) x.perfect++;
        if (act < op && opt > op) x.lostLine.push({ y: +y, w: +w, act, opt, op, o: own[opp[w + '|' + tid]] });
        const o = teams[opp[w + '|' + tid]];
        if (o && act > op && o[1] > act) x.wonLuck++;
      }));
    });
    const rows = Object.values(r).filter(x => x.n).sort((a, b) => b.act / b.opt - a.act / a.opt);
    const allLost = rows.flatMap(x => x.lostLine.map(l => ({ ...l, m: x.f.id }))).sort((a, b) => (b.opt - b.act) - (a.opt - a.act)).slice(0, 12);
    const ev = (kind) => Object.entries(A.seasons).flatMap(([y, S]) => { const own = {}; S.teams.forEach(t => { own[t.id] = t.owner; }); return (S.events[kind] || []).map(x => ({ y: +y, x, m: own[x[1]], S })); });
    const pn = (S, id) => e(((S.players || {})[id] || [])[0] || String(id));
    const starts = ev('starts').sort((a, b) => (b.x[3] - b.x[4]) - (a.x[3] - a.x[4])).slice(0, 10);
    const benches = ev('benches').sort((a, b) => (b.x[3] - b.x[5]) - (a.x[3] - a.x[5])).slice(0, 10);
    const lab = (id, y) => `${e(m.mgr[id].emoji)} ${e(m.mgr[id].names[y] || m.mgr[id].label)}`;
    return `
      <div class="page-sub explain" style="margin-bottom:10px">Aus den ${e(A.source || 'ESPN')}-Wochenaufstellungen ${Object.keys(A.seasons)[0]}–${Object.keys(A.seasons).pop()} (Hauptrunde und Playoffs, ohne Platzierungsspiele). <b>Effizienz</b> = Punkte ÷ bestmögliche Aufstellung. <b>Vs. Projektion</b> = eigene Punkte minus die Punkte, die die ${e(A.source || 'ESPN')}-Projektions-Bestaufstellung geholt hätte: positiv heißt, die eigenen Entscheidungen waren besser als stur nach Projektion.</div>
      <div class="table-wrap"><table class="table compact">
        <thead><tr><th>Manager</th><th class="num">Wochen</th><th class="num">Effizienz</th><th class="num" title="Ø Punkte pro Woche auf der Bank verschenkt">Ø liegen gelassen</th><th class="num" title="Wochen mit perfekter Aufstellung">Perfekt</th><th class="num" title="Ø pro Woche gegenüber der Projektions-Bestaufstellung">Vs. Projektion</th><th class="num" title="Niederlagen, die mit der besten Aufstellung Siege gewesen wären">Durch Aufstellung verloren</th><th class="num" title="Siege, obwohl der Gegner mit seiner besten Aufstellung gewonnen hätte">Glück gehabt</th></tr></thead>
        <tbody>${rows.map(x => `<tr><td>${fCell(ui, x.f)}</td><td class="num">${x.n}</td>
          <td class="num strong" data-sort-value="${x.act / x.opt}">${pct(x.act / x.opt)}</td>
          <td class="num" data-sort-value="${(x.opt - x.act) / x.n}">${fmt((x.opt - x.act) / x.n)}</td>
          <td class="num">${x.perfect}</td>
          <td class="num ${x.act >= x.proj ? 'up' : 'down'}" data-sort-value="${(x.act - x.proj) / x.n}">${x.act >= x.proj ? '+' : ''}${fmt((x.act - x.proj) / x.n, 2)}</td>
          <td class="num" data-sort-value="${x.lostLine.length}">${x.lostLine.length}</td>
          <td class="num">${x.wonLuck}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="ah-recs">
        <div class="card ah-rec"><h3>🤦 Teuerste Aufstellungs-Niederlagen</h3><table class="table compact"><tbody>${allLost.map((l, i) => `<tr><td class="num muted">${i + 1}</td><td>${lab(l.m, l.y)} <small class="muted">vs ${l.o ? lab(l.o, l.y) : '?'}</small></td><td class="num">${fmt(l.act, 2)} : ${fmt(l.op, 2)}</td><td class="muted">${l.y} W${l.w} · optimal ${fmt(l.opt, 2)}</td></tr>`).join('')}</tbody></table></div>
        <div class="card ah-rec"><h3>🍀 Lucky Starts</h3><table class="table compact"><tbody>${starts.map((s, i) => `<tr><td class="num muted">${i + 1}</td><td>${pn(s.S, s.x[2])} <small class="muted">bei ${lab(s.m, s.y)}</small></td><td class="num strong">${fmt(s.x[3])}</td><td class="muted">${s.y} W${s.x[0]} · Proj. ${fmt(s.x[4])}</td></tr>`).join('')}</tbody></table></div>
        <div class="card ah-rec"><h3>🪑 Bitterste Bankentscheidungen</h3><table class="table compact"><tbody>${benches.map((s, i) => `<tr><td class="num muted">${i + 1}</td><td>${pn(s.S, s.x[2])} <b>${fmt(s.x[3])}</b> auf der Bank <small class="muted">statt ${pn(s.S, s.x[4])} (${fmt(s.x[5])})</small></td><td>${lab(s.m, s.y)}</td><td class="muted">${s.y} W${s.x[0]}</td></tr>`).join('')}</tbody></table></div>
      </div>`;
  }


  // ---------- gemeinsame Helfer ----------
  const ownerMap = S => { const o = {}; S.teams.forEach(t => { o[t.id] = t.owner; }); return o; };
  const sd = a => { if (a.length < 2) return 0; const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
  const wkPts = (S, pid, w) => { const v = (S.season || {})[pid]; return v && v[1] ? (v[1][w] || 0) : 0; };
  const posOf = (S, pid) => POS[((S.players || {})[pid] || [])[1]] || '?';
  // Beste Aufstellung aus einer Spielerliste für eine Woche (QB, 2 RB, 2 WR, TE, FLEX, K, D/ST – laut Liga-Slots)
  function bestBall(S, pids, w) {
    const sl = S.settings.slots || {};
    const need = { QB: sl[0] || 1, RB: sl[2] || 2, WR: sl[4] || 2, TE: sl[6] || 1, K: sl[17] || 1, 'D/ST': sl[16] || 1 };
    const flex = sl[23] || 1;
    const by = {};
    pids.forEach(id => { const p = posOf(S, id); (by[p] = by[p] || []).push(wkPts(S, id, w)); });
    Object.values(by).forEach(a => a.sort((x, y) => y - x));
    let sum = 0; const rest = [];
    Object.entries(need).forEach(([p, n]) => { const a = by[p] || []; sum += a.slice(0, n).reduce((x, y) => x + y, 0); if (['RB', 'WR', 'TE'].includes(p)) rest.push(...a.slice(n)); });
    rest.sort((x, y) => y - x);
    return sum + rest.slice(0, flex).reduce((x, y) => x + y, 0);
  }
  // Pick-Bewertung: Saisonpunkte minus Ø der Position in derselben Runde (±1)
  function pickValues(A, years) {
    const out = [];
    years.forEach(y => {
      const S = A.seasons[y]; if (!S) return; const own = ownerMap(S);
      const picks = S.draft.filter(p => !p[4]).map(p => ({ y, pk: p[0], rd: p[1], m: own[p[2]], pid: p[3], pos: posOf(S, p[3]), pts: ((S.season || {})[p[3]] || [])[0] }));
      if (!picks.some(p => p.pts)) return;
      picks.forEach(p => {
        if (p.pts == null || p.rd > 8) return;
        const peers = picks.filter(q => q.pos === p.pos && Math.abs(q.rd - p.rd) <= 1 && q.pts != null);
        p.val = p.pts - peers.reduce((a, q) => a + q.pts, 0) / peers.length;
        out.push(p);
      });
    });
    return out;
  }
  const seasonSeg = (m, st, key) => { const ys = m.years.filter(y => m.A.seasons[y]); const cur = ys.includes(st[key]) ? st[key] : ys[ys.length - 1]; return { cur, html: `<div class="seg" role="group">${ys.map(y => `<button type="button" class="seg-btn${y === cur ? ' active' : ''}" data-hseason="${key}:${y}">${y}</button>`).join('')}</div>` }; };

  // ---------- Was wäre wenn ----------
  function whatif(ctx, m, st) {
    const { ui } = ctx; const e = ui.esc; const A = m.A;
    const { cur: y, html: seg } = seasonSeg(m, st, 'wiSeason');
    const S = A.seasons[y]; const own = ownerMap(S);
    const reg = S.settings.regWeeks;
    const regGames = S.games.filter(g => g[5] === 'NONE' && g[0] <= reg);
    const score = {}, opp = {};
    regGames.forEach(g => { score[g[0] + '|' + g[1]] = g[3]; score[g[0] + '|' + g[2]] = g[4]; opp[g[0] + '|' + g[1]] = g[2]; opp[g[0] + '|' + g[2]] = g[1]; });
    const teams = S.teams.slice().sort((a, b) => a.seed - b.seed);
    const lab = t => `${e(m.mgr[t.owner].emoji)} ${e(t.name)}`;
    // Schedule-Swap: Zeile A mit dem Spielplan von Spalte B
    const swap = (a, b) => {
      let w = 0, l = 0;
      for (let wk = 1; wk <= reg; wk++) {
        let o = opp[wk + '|' + b.id]; if (o == null) continue;
        if (o === a.id) o = b.id;
        const sa = score[wk + '|' + a.id], so = score[wk + '|' + o];
        if (sa == null || so == null) continue;
        if (sa > so) w++; else if (sa < so) l++;
      }
      return [w, l];
    };
    const mat = teams.map(a => `<tr><td>${lab(a)}</td>${teams.map(b => { const [w, l] = swap(a, b); const self = a.id === b.id; const d = w - a.w; return `<td class="num ${self ? 'ah-diag' : d > 0 ? 'ah-up' : d < 0 ? 'ah-down' : ''}" title="${e(a.name)} mit dem Spielplan von ${e(b.name)}: ${w}-${l} (echt ${a.w}-${a.l})">${w}-${l}</td>`; }).join('')}<td class="num muted">${(() => { const r = teams.map(b => swap(a, b)[0]); return `${Math.min(...r)}–${Math.max(...r)}`; })()}</td></tr>`).join('');
    // Median-Spiel: jede Woche zusätzlich Sieg, wenn über dem Median
    const med = {};
    teams.forEach(t => { med[t.id] = { w: t.w, l: t.l, pf: t.pf }; });
    for (let wk = 1; wk <= reg; wk++) {
      const arr = teams.map(t => score[wk + '|' + t.id]).filter(x => x != null).sort((a, b) => a - b);
      if (!arr.length) continue;
      const mid = (arr[Math.floor((arr.length - 1) / 2)] + arr[Math.ceil((arr.length - 1) / 2)]) / 2;
      teams.forEach(t => { const sc = score[wk + '|' + t.id]; if (sc == null) return; if (sc > mid) med[t.id].w++; else med[t.id].l++; });
    }
    const medRank = teams.slice().sort((a, b) => (med[b.id].w - med[a.id].w) || (b.pf - a.pf));
    const medRows = medRank.map((t, i) => { const d = t.seed - (i + 1); return `<tr><td class="num">${i + 1}</td><td>${lab(t)}</td><td class="num">${med[t.id].w}-${med[t.id].l}</td><td class="num">${t.seed}</td><td class="num ${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '▲' + d : d < 0 ? '▼' + (-d) : '–'}</td><td class="num">${(i + 1 <= S.settings.playoffTeams) !== (t.seed <= S.settings.playoffTeams) ? (i + 1 <= S.settings.playoffTeams ? '✅ rein' : '❌ raus') : ''}</td></tr>`; }).join('');
    // Shadow Best Ball: Draft-Kader (inkl. Keeper) ohne jeden Wechsel, jede Woche beste Aufstellung
    const draftBy = {}; S.draft.forEach(p => { (draftBy[p[2]] = draftBy[p[2]] || []).push(p[3]); });
    const haveWk = Object.values(S.season || {}).some(v => v[1] && Object.keys(v[1]).length);
    let bbHtml = '<div class="note">Shadow Best Ball folgt, sobald der Archiv-Sync die Wochenpunkte geladen hat.</div>';
    if (haveWk) {
      const bb = teams.map(t => { let tot = 0; for (let wk = 1; wk <= reg; wk++) tot += bestBall(S, draftBy[t.id] || [], wk); return { t, tot, real: t.pf }; }).sort((a, b) => b.tot - a.tot);
      // Waiver-Team: alle Spieler, die nicht gedraftet, aber im Lauf der Saison aufgenommen wurden
      const drafted = new Set(S.draft.map(p => p[3]));
      const wv = [...new Set(S.tx.flatMap(x => x[4].filter(i => i[1] === 'ADD').map(i => i[0])))].filter(id => !drafted.has(id));
      let wvTot = 0; for (let wk = 1; wk <= reg; wk++) wvTot += bestBall(S, wv, wk);
      const worse = bb.filter(x => x.tot < wvTot).length;
      bbHtml = `<div class="page-sub explain" style="margin:-4px 0 10px">Jeder Draft-Kader (inkl. Keeper) ohne einen einzigen Wechsel, jede Woche automatisch die beste Aufstellung (Best Ball), Hauptrunde. Zum Vergleich ein <b>Waiver-Team</b> aus allen ungedrafteten Spielern, die im Lauf der Saison jemand aufgenommen hat: <b>${fmt(wvTot, 0)}</b> Punkte – ${worse ? `<b>${worse} Draft-Kader ${worse === 1 ? 'war' : 'waren'} schlechter</b>.` : 'kein Draft-Kader war schlechter.'}</div>
        <div class="table-wrap"><table class="table compact"><thead><tr><th>#</th><th>Team</th><th class="num">Draft-Best-Ball</th><th class="num">Echte Punkte</th><th class="num" title="Echte Punkte minus Draft-Best-Ball: was Waiver, Trades und Aufstellung gebracht haben">Δ Management</th><th class="num">Hauptrunde</th></tr></thead>
        <tbody>${bb.map((x, i) => `<tr><td class="num">${i + 1}</td><td>${lab(x.t)}</td><td class="num strong">${fmt(x.tot, 0)}</td><td class="num">${fmt(x.real, 0)}</td><td class="num ${x.real >= x.tot ? 'up' : 'down'}">${x.real >= x.tot ? '+' : ''}${fmt(x.real - x.tot, 0)}</td><td class="num">Platz ${x.t.seed}</td></tr>`).join('')}
        <tr class="ah-ref"><td></td><td>🗑️ Waiver-Team</td><td class="num strong">${fmt(wvTot, 0)}</td><td></td><td></td><td></td></tr></tbody></table></div>`;
    }
    return `<div class="ah-toolbar"><span class="muted">Saison:</span> ${seg}</div>
      <h2 class="group-title">🔀 Spielplan-Tausch</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">Zeile = Team mit seinen eigenen Punkten, Spalte = Spielplan eines anderen Teams. Grün = mit diesem Spielplan mehr Siege als in echt, rot = weniger. Rechte Spalte: Spanne über alle Spielpläne.</div>
      <div class="table-wrap"><table class="table compact ah-swap"><thead><tr><th>mit Spielplan von →</th>${teams.map(t => `<th class="num" title="${e(t.name)}">${e(m.mgr[t.owner].emoji)}</th>`).join('')}<th class="num">Spanne</th></tr></thead><tbody>${mat}</tbody></table></div>
      <h2 class="group-title">➗ Mit Median-Spiel</h2>
      <div class="page-sub explain" style="margin:-4px 0 10px">So hätte die Hauptrunde ausgesehen, wenn es jede Woche zusätzlich einen Sieg für alle über dem Median gegeben hätte (wie in DOPE). Gleichstand nach Punkten.</div>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>#</th><th>Team</th><th class="num">Bilanz mit Median</th><th class="num">Echter Platz</th><th class="num">Δ</th><th class="num">Playoffs</th></tr></thead><tbody>${medRows}</tbody></table></div>
      <h2 class="group-title">🧺 Shadow Best Ball</h2>${bbHtml}`;
  }

  // ---------- Trades & Waiver ----------
  function moves(ctx, m, st) {
    const { ui } = ctx; const e = ui.esc; const A = m.A;
    const ys = m.years.filter(y => A.seasons[y]);
    const haveWk = ys.some(y => Object.values(A.seasons[y].season || {}).some(v => v[1] && Object.keys(v[1]).length));
    const per = {}; const P = id => per[id] || (per[id] = { f: m.mgr[id], trades: 0, tNet: 0, tWin: 0, adds: 0, addPts: 0, drops: 0 });
    const trades = [], pickups = [], partners = {}, playerTrades = {};
    ys.forEach(y => {
      const S = A.seasons[y]; const own = ownerMap(S);
      const last = Math.max(...Object.keys(S.weeks).map(Number));
      const tx = S.tx.slice().sort((a, b) => a[0] - b[0]);
      // Besitz-Ende: nächster Abgang desselben Spielers vom selben Team
      const endOf = (i, pid, team) => { for (let j = i + 1; j < tx.length; j++) if (tx[j][4].some(it => it[0] === pid && it[2] === team && (it[1] === 'DROP' || it[1] === 'TRADE'))) return tx[j][3]; return last; };
      const ros = (pid, from, to) => { let s = 0; for (let w = from; w <= to; w++) s += wkPts(S, pid, w); return s; };
      tx.forEach((x, i) => {
        const w = x[3];
        if (x[1] === 'TRADE_ACCEPT') {
          const sides = {};
          x[4].filter(it => it[1] === 'TRADE').forEach(it => { const to = it[3]; (sides[to] = sides[to] || []).push(it[0]); (playerTrades[y + '|' + it[0]] = playerTrades[y + '|' + it[0]] || { y, pid: it[0], n: 0, S }).n++; });
          const tids = Object.keys(sides).map(Number);
          if (tids.length !== 2) return;
          const val = {}; tids.forEach(t => { val[t] = sides[t].reduce((a, pid) => a + ros(pid, w + 1, endOf(i, pid, t)), 0); });
          const [a, b] = tids;
          trades.push({ y, w, a: own[a], b: own[b], ta: a, tb: b, pa: sides[a], pb: sides[b], va: val[a], vb: val[b], S });
          [[a, b], [b, a]].forEach(([p, q]) => { const r = P(own[p]); r.trades++; r.tNet += val[p] - val[q]; if (val[p] > val[q]) r.tWin++; });
          const k = [own[a], own[b]].sort().join('|'); partners[k] = (partners[k] || 0) + 1;
        } else {
          x[4].forEach(it => {
            if (it[1] === 'ADD' && own[it[3]]) {
              const pts = ros(it[0], w + 1, endOf(i, it[0], it[3]));
              const r = P(own[it[3]]); r.adds++; r.addPts += pts;
              pickups.push({ y, w, m: own[it[3]], pid: it[0], pts, S });
            }
            if (it[1] === 'DROP' && own[it[2]]) P(own[it[2]]).drops++;
          });
        }
      });
    });
    const lab = (id, y) => `${e(m.mgr[id].emoji)} ${e(m.mgr[id].names[y] || m.mgr[id].label)}`;
    const pn = (S, id) => e(((S.players || {})[id] || [])[0] || String(id));
    const rows = Object.values(per).sort((a, b) => b.addPts - a.addPts);
    const best = trades.slice().sort((a, b) => Math.abs(b.va - b.vb) - Math.abs(a.va - a.vb)).slice(0, 12);
    const tradeLine = t => { const win = t.va >= t.vb; const [wm, lm, wp, lp, wv, lv] = win ? [t.a, t.b, t.pa, t.pb, t.va, t.vb] : [t.b, t.a, t.pb, t.pa, t.vb, t.va]; return `<tr><td class="muted">${t.y} W${t.w}</td><td>${lab(wm, t.y)} <small class="muted">bekam ${wp.map(id => pn(t.S, id)).join(', ')}</small></td><td>${lab(lm, t.y)} <small class="muted">bekam ${lp.map(id => pn(t.S, id)).join(', ') || '–'}</small></td><td class="num strong">+${fmt(wv - lv, 0)}</td></tr>`; };
    const pk = pickups.sort((a, b) => b.pts - a.pts).slice(0, 15);
    const part = Object.entries(partners).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const mostTraded = Object.values(playerTrades).sort((a, b) => b.n - a.n).filter(x => x.n > 1).slice(0, 6);
    const note = haveWk ? '' : '<div class="note">Die Punkte nach dem Wechsel erscheinen, sobald der Archiv-Sync die Wochenpunkte aller bewegten Spieler geladen hat.</div>';
    return `${note}
      <div class="page-sub explain" style="margin-bottom:10px">Gezählt werden die Punkte, die ein Spieler <b>ab der Woche nach dem Wechsel</b> holte, solange er beim neuen Team blieb (egal ob Startelf oder Bank). <b>Trade-Netto</b> = Punkte der erhaltenen minus der abgegebenen Spieler. Draft-Picks in Trades zählen nicht. ${e(A.source || 'ESPN')} liefert Transaktionen ${ys[0]}–${ys[ys.length - 1]}.</div>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>Manager</th><th class="num">Trades</th><th class="num" title="Trades, bei denen man mehr Punkte bekommen als abgegeben hat">Gewonnen</th><th class="num">Trade-Netto</th><th class="num">Adds</th><th class="num" title="Punkte aller aufgenommenen Spieler nach der Aufnahme">Punkte aus Adds</th><th class="num">Ø je Add</th><th class="num">Drops</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${fCell(ui, r.f)}</td><td class="num">${r.trades}</td><td class="num">${r.trades ? `${r.tWin} <small class="muted">(${pct(r.tWin / r.trades)})</small>` : '–'}</td><td class="num ${r.tNet >= 0 ? 'up' : 'down'}" data-sort-value="${r.tNet}">${r.trades ? (r.tNet >= 0 ? '+' : '') + fmt(r.tNet, 0) : '–'}</td><td class="num">${r.adds}</td><td class="num" data-sort-value="${r.addPts}">${fmt(r.addPts, 0)}</td><td class="num" data-sort-value="${r.adds ? r.addPts / r.adds : 0}">${r.adds ? fmt(r.addPts / r.adds) : '–'}</td><td class="num">${r.drops}</td></tr>`).join('')}</tbody></table></div>
      <h2 class="group-title">⚖️ Die einseitigsten Trades</h2>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>Wann</th><th>Gewinner</th><th>Verlierer</th><th class="num">Netto</th></tr></thead><tbody>${best.map(tradeLine).join('')}</tbody></table></div>
      <div class="ah-recs">
        <div class="card ah-rec"><h3>💰 Beste Waiver-Pickups</h3><table class="table compact"><tbody>${pk.map((p, i) => `<tr><td class="num muted">${i + 1}</td><td>${pn(p.S, p.pid)} <small class="muted">${posOf(p.S, p.pid)}</small></td><td>${lab(p.m, p.y)}</td><td class="num strong">${fmt(p.pts, 0)}</td><td class="muted">${p.y} W${p.w}</td></tr>`).join('')}</tbody></table></div>
        <div class="card ah-rec"><h3>🤝 Häufigste Trade-Partner</h3><table class="table compact"><tbody>${part.map(([k, n], i) => { const [x, y2] = k.split('|'); return `<tr><td class="num muted">${i + 1}</td><td>${e(m.mgr[x].emoji)} ${e(m.mgr[x].label)} ⇄ ${e(m.mgr[y2].emoji)} ${e(m.mgr[y2].label)}</td><td class="num strong">${n}</td></tr>`; }).join('')}</tbody></table>
          ${mostTraded.length ? `<h3 style="margin-top:10px">🔁 Mehrfach getradet (in einer Saison)</h3><table class="table compact"><tbody>${mostTraded.map(x => `<tr><td>${pn(x.S, x.pid)}</td><td class="muted">${x.y}</td><td class="num strong">${x.n}×</td></tr>`).join('')}</tbody></table>` : ''}</div>
      </div>`;
  }

  // ---------- Profil-Kennzahlen (Konstanz, knappe Spiele, Playoff-Form) ----------
  function profile(ctx, m) {
    const { ui } = ctx;
    const rows = Object.values(m.mgr).map(f => {
      const reg = [], po = []; let cw = 0, cl = 0, hiW = 0, hiN = 0, loW = 0, loN = 0;
      m.games.forEach(g => {
        const side = g.a === f.id ? [g.pa, g.pb] : g.b === f.id ? [g.pb, g.pa] : null; if (!side) return;
        if (g.kind === 'reg') {
          reg.push(side[0]);
          if (Math.abs(side[0] - side[1]) < 10) { if (side[0] > side[1]) cw++; else cl++; }
        } else if (g.kind === 'po') po.push(side[0]);
      });
      const avg = reg.reduce((a, b) => a + b, 0) / (reg.length || 1);
      m.games.filter(g => g.kind === 'reg' && (g.a === f.id || g.b === f.id)).forEach(g => { const me = g.a === f.id ? g.pa : g.pb, op = g.a === f.id ? g.pb : g.pa; if (me >= avg) { hiN++; if (me > op) hiW++; } else { loN++; if (me > op) loW++; } });
      const poAvg = po.length ? po.reduce((a, b) => a + b, 0) / po.length : null;
      return { f, n: reg.length, avg, sd: sd(reg), best: Math.max(...reg), worst: Math.min(...reg), cw, cl, po: po.length, poAvg, loW, loN, hiW, hiN };
    }).filter(r => r.n >= 13).sort((a, b) => a.sd - b.sd);
    return `<div class="page-sub explain" style="margin-bottom:10px">Hauptrunde, alle Jahre. <b>Konstanz</b> = Standardabweichung der Wochenscores (klein = verlässlich). <b>Knappe Spiele</b> = weniger als 10 Punkte Unterschied. <b>Playoff-Form</b> = Ø in Playoff-Spielen minus Ø Hauptrunde. <b>Unter Ø gewonnen</b> = Siegquote in Wochen unter dem eigenen Schnitt (Glück oder schwache Gegner).</div>
      <div class="table-wrap"><table class="table compact"><thead><tr><th>Manager</th><th class="num">Ø</th><th class="num" title="Standardabweichung">Konstanz ±</th><th class="num">Bester</th><th class="num">Schlechtester</th><th class="num">Knappe Spiele</th><th class="num" title="Playoff-Spiele: Ø und Abweichung vom Hauptrunden-Ø">Playoff-Form</th><th class="num">Über Ø gewonnen</th><th class="num">Unter Ø gewonnen</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${fCell(ui, r.f)}</td><td class="num">${fmt(r.avg)}</td><td class="num strong" data-sort-value="${r.sd}">±${fmt(r.sd)}</td><td class="num">${fmt(r.best)}</td><td class="num">${fmt(r.worst)}</td><td class="num" data-sort-value="${r.cw + r.cl ? r.cw / (r.cw + r.cl) : 0}">${r.cw}-${r.cl}</td><td class="num ${r.poAvg == null ? '' : r.poAvg >= r.avg ? 'up' : 'down'}" data-sort-value="${r.poAvg == null ? -999 : r.poAvg - r.avg}">${r.poAvg == null ? '–' : `${fmt(r.poAvg)} <small>(${r.poAvg >= r.avg ? '+' : ''}${fmt(r.poAvg - r.avg)})</small>`} <small class="muted">${r.po ? r.po + ' Sp.' : ''}</small></td><td class="num" data-sort-value="${r.hiN ? r.hiW / r.hiN : 0}">${r.hiN ? pct(r.hiW / r.hiN) : '–'}</td><td class="num" data-sort-value="${r.loN ? r.loW / r.loN : 0}">${r.loN ? pct(r.loW / r.loN) : '–'}</td></tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- Erklärungen für Spaltenköpfe und Listen (Tooltip) ----------
  const GLOSSARY = {
    '#': 'Platz in dieser Tabelle',
    'manager': 'Manager über alle Teamnamen hinweg (ESPN- bzw. Sleeper-Konto)',
    'franchise': 'Franchise über alle Teamnamen hinweg (umbenannte Teams zusammengeführt)',
    'team': 'Teamname in dieser Saison',
    'jahr': 'Saison',
    'champion': 'Sieger des Finals',
    'vize': 'Verlierer des Finals',
    'dritter': 'Sieger des Spiels um Platz 3',
    'ø platz': 'Durchschnittlicher Hauptrunden-Platz über alle Saisons',
    'titel': 'Anzahl Meisterschaften',
    's': 'Saisons in der Liga',
    'w-l-t': 'Siege-Niederlagen-Unentschieden in der Hauptrunde',
    'sieg-%': 'Siegquote in der Hauptrunde: Siege (+ halbe Unentschieden) ÷ Spiele',
    'ø pf': 'Points For: Ø eigene Punkte pro Hauptrunden-Spiel',
    'ø pa': 'Points Against: Ø Punkte der Gegner pro Hauptrunden-Spiel – hoch heißt, man hatte meist starke Gegner',
    'all-play': 'Siegquote, wenn man jede Woche gegen alle anderen Teams gespielt hätte – zeigt die echte Stärke ohne Spielplan-Glück',
    'glück': 'Echte Siege minus erwartete Siege laut All-Play. Plus = Spielplan hat geholfen, Minus = Pech mit den Gegnern',
    'po': 'Playoff-Teilnahmen',
    'po w-l': 'Bilanz in Playoff-Spielen (ohne Platzierungsspiele)',
    'finals': 'Final-Teilnahmen',
    '🏆': 'Meisterschaften',
    '🥄': 'Letzter Platz der Hauptrunde (Holzlöffel)',
    'spiele': 'Hauptrunden-Spiele',
    'wochen-letzter': 'Wochen mit dem schlechtesten Score der ganzen Liga',
    'wochen-bester': 'Wochen mit dem besten Score der ganzen Liga',
    'klatschen': `Niederlagen mit ${BLOWOUT} oder mehr Punkten Rückstand`,
    'pech': 'Niederlagen, obwohl man den zweitbesten Score der ganzen Woche hatte – nur der eine Gegner war besser',
    'letzter': 'Saisons als Letzter der Hauptrunde',
    'total failure': 'Saisons mit den meisten Punkten der Liga, aber ohne Playoffs',
    'ø': 'Durchschnitt',
    'konstanz ±': 'Standardabweichung der Wochenscores: so stark schwankt ein Team im Schnitt um seinen Ø. Klein = verlässlich, groß = Wundertüte',
    'bester': 'Höchster Score in einem Hauptrunden-Spiel',
    'schlechtester': 'Niedrigster Score in einem Hauptrunden-Spiel',
    'knappe spiele': 'Bilanz in Spielen mit weniger als 10 Punkten Unterschied – Nervenstärke oder Glück',
    'playoff-form': 'Ø Punkte in Playoff-Spielen; in Klammern der Unterschied zum Hauptrunden-Ø',
    'über ø gewonnen': 'Siegquote in Wochen, in denen man mindestens den eigenen Schnitt erreicht hat',
    'unter ø gewonnen': 'Siegquote in Wochen unter dem eigenen Schnitt – hoch heißt: schwache Wochen trotzdem gewonnen (Glück oder schwache Gegner)',
    'lieblingsgegner': 'Gegner mit der besten eigenen Bilanz (mindestens 4 Duelle)',
    'angstgegner': 'Gegner mit der schlechtesten eigenen Bilanz (mindestens 4 Duelle)',
    'mit spielplan von →': 'Zeile = Team mit seinen echten Punkten, Spalte = Spielplan eines anderen Teams',
    'spanne': 'Wenigste bis meiste Siege über alle möglichen Spielpläne',
    'bilanz mit median': 'Bilanz, wenn es jede Woche zusätzlich einen Sieg für alle über dem Wochen-Median gegeben hätte',
    'echter platz': 'Tatsächlicher Platz nach der Hauptrunde',
    'δ': 'Plätze gewonnen (▲) oder verloren (▼) gegenüber dem echten Platz',
    'playoffs': 'Hätte das Median-Spiel über die Playoff-Teilnahme entschieden?',
    'draft-best-ball': 'Punkte des Draft-Kaders ohne jeden Wechsel, jede Woche mit der bestmöglichen Aufstellung (Hauptrunde)',
    'echte punkte': 'Tatsächlich erzielte Punkte in der Hauptrunde',
    'δ management': 'Echte Punkte minus Draft-Best-Ball: was Waiver, Trades und Aufstellung gebracht (oder gekostet) haben',
    'hauptrunde': 'Platz nach der Hauptrunde',
    'qb-anteil': 'Anteil der Picks, die ein QB waren (gewichtet, jüngere Drafts zählen mehr)',
    'rb-anteil': 'Anteil der Picks, die ein RB waren (gewichtet, jüngere Drafts zählen mehr)',
    'wr-anteil': 'Anteil der Picks, die ein WR waren (gewichtet, jüngere Drafts zählen mehr)',
    'te-anteil': 'Anteil der Picks, die ein TE waren (gewichtet, jüngere Drafts zählen mehr)',
    'picks': 'Anzahl der ausgewerteten Picks',
    'pick': 'Draft-Position in Runde 1',
    'saisons': 'Anzahl Saisons',
    'bilanz': 'Hauptrunden-Bilanz',
    'ø endplatz': 'Durchschnittlicher Endplatz nach den Playoffs',
    'wochen': 'Ausgewertete Wochen',
    'effizienz': 'Erzielte Punkte ÷ Punkte der bestmöglichen Aufstellung. 100 % = immer perfekt aufgestellt',
    'ø liegen gelassen': 'Ø Punkte pro Woche, die auf der Bank verschenkt wurden',
    'perfekt': 'Wochen mit perfekter Aufstellung',
    'vs. projektion': 'Ø pro Woche gegenüber der Aufstellung, die die Projektionen der Plattform (ESPN bzw. Sleeper) empfohlen hätten. Plus = besser als die Projektion',
    'durch aufstellung verloren': 'Niederlagen, die mit der besten Aufstellung gewonnen worden wären',
    'glück gehabt': 'Siege, obwohl die Projektions-Aufstellung der Plattform verloren hätte',
    'trades': 'Anzahl Trades',
    'gewonnen': 'Trades, bei denen man danach mehr Punkte bekommen als abgegeben hat',
    'trade-netto': 'Punkte der erhaltenen minus der abgegebenen Spieler nach dem Trade (solange sie beim neuen Team blieben)',
    'adds': 'Spieler vom Waiver/Free Agency aufgenommen',
    'punkte aus adds': 'Punkte aller aufgenommenen Spieler ab der Woche nach der Aufnahme, solange sie im Kader blieben',
    'ø je add': 'Punkte aus Adds ÷ Anzahl Adds',
    'drops': 'Entlassene Spieler',
    'wann': 'Saison und Woche',
    'gewinner': 'Team, das nach dem Trade mehr Punkte bekam',
    'verlierer': 'Team, das nach dem Trade weniger Punkte bekam',
    'netto': 'Punkte-Unterschied der beiden Trade-Seiten nach dem Trade',
    // Listen-Überschriften
    'höchste scores': 'Höchste Punktzahlen eines Teams in einem Spiel (Hauptrunde und Playoffs)',
    'niedrigste scores': 'Niedrigste Punktzahlen eines Teams in einem Spiel',
    'höchste siege': 'Größter Punkte-Vorsprung in einem Spiel',
    'knappste spiele': 'Kleinster Punkte-Unterschied in einem Spiel',
    'höchste niederlagen-scores': 'Die meisten Punkte, mit denen man trotzdem verloren hat',
    'billigste siege': 'Die wenigsten Punkte, mit denen man trotzdem gewonnen hat',
    'beste hauptrunden': 'Beste Bilanz einer Hauptrunde',
    'meiste punkte pro spiel (saison)': 'Höchster Punkteschnitt über eine ganze Hauptrunde',
    'längste siegesserien': 'Meiste Hauptrunden-Siege in Folge, auch über Saisongrenzen',
    'längste niederlagenserien': 'Meiste Hauptrunden-Niederlagen in Folge, auch über Saisongrenzen',
    'größte steals': 'Picks, die viel mehr Punkte brachten als die gleiche Position in derselben Runde im Schnitt',
    'größte busts': 'Picks, die viel weniger Punkte brachten als die gleiche Position in derselben Runde im Schnitt',
    'teuerste aufstellungs-niederlagen': 'Niederlagen mit dem größten Abstand zwischen bester und tatsächlicher Aufstellung',
    'lucky starts': 'Starter, die mindestens 15 Punkte über ihrer Projektion (ESPN bzw. Sleeper) lagen',
    'bitterste bankentscheidungen': 'Bankspieler, die mindestens 15 Punkte mehr holten als der schwächste mögliche Starter',
    'beste waiver-pickups': 'Aufgenommene Spieler mit den meisten Punkten danach (solange im Kader)',
    'häufigste trade-partner': 'Manager-Paare mit den meisten gemeinsamen Trades',
    'mehrfach getradet (in einer saison)': 'Spieler, die in einer Saison mehr als einmal getradet wurden',
  };
  const glossKey = t => t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();
  // Setzt Erklärungen auf alle Spaltenköpfe/Listen-Titel ohne eigenen Tooltip und macht sie auch per Tippen sichtbar
  function annotate(root) {
    root.querySelectorAll('th, .ah-rec h3, .lg-hist th').forEach(el => {
      const raw = el.textContent.trim();
      if (!raw) return;
      let tip = el.getAttribute('title');
      if (!tip) {
        const k = glossKey(raw);
        tip = GLOSSARY[k] || GLOSSARY[raw] || (/^\d{4}$/.test(k) ? `Endplatz nach den Playoffs ${k} (Tooltip in der Zelle: Hauptrunden-Platz, Bilanz, Teamname)` : null);
      }
      if (!tip) return;
      el.removeAttribute('title');
      el.dataset.tip = tip;
      el.classList.add('has-tip');
    });
    if (window._mfhfbTipBound) return; window._mfhfbTipBound = true; const R = document;
    let box = null, timer = null;
    const hide = () => { if (box) { box.remove(); box = null; } clearTimeout(timer); };
    const show = el => {
      hide();
      box = document.createElement('div'); box.className = 'tip-box'; box.textContent = el.dataset.tip;
      document.body.appendChild(box);
      const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
      const left = Math.max(8, Math.min(window.innerWidth - b.width - 8, r.left + r.width / 2 - b.width / 2));
      const top = r.top - b.height - 8 < 8 ? r.bottom + 8 : r.top - b.height - 8;
      box.style.left = left + 'px'; box.style.top = top + 'px';
    };
    R.addEventListener('mouseover', ev => { const el = ev.target.closest('[data-tip]'); if (el) show(el); });
    R.addEventListener('mouseout', ev => { const el = ev.target.closest('[data-tip]'); if (el && !el.contains(ev.relatedTarget)) hide(); });
    R.addEventListener('touchstart', ev => { const el = ev.target.closest('[data-tip]'); if (!el) return; show(el); timer = setTimeout(hide, 3500); }, { passive: true });
    window.addEventListener('scroll', hide, { passive: true, capture: true }); window.addEventListener('hashchange', hide);
  }

  const TABS = [
    { id: 'alltime', label: '🏆 Ewige Tabelle', fn: alltime },
    { id: 'records', label: '📊 Rekorde', fn: records },
    { id: 'shame', label: '🤡 Hall of Shame', fn: shame },
    { id: 'profile', label: '📈 Profil', fn: profile },
    { id: 'h2h', label: '⚔️ H2H', fn: h2h },
    { id: 'whatif', label: '🔀 Was wäre wenn', fn: whatif },
    { id: 'draft', label: '📋 Draft', fn: draft },
    { id: 'lineup', label: '🧠 Lineup-IQ', fn: lineup },
    { id: 'moves', label: '🔄 Trades & Waiver', fn: moves },
  ];
  return { model, TABS, annotate, GLOSSARY, pickValues, POS };
})();
