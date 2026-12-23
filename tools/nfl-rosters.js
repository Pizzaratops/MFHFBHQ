// ============================================================
//  Tool: Teams & Roster
//  #/<liga>/teams            → Übersicht aller Teams (Record, Kadergröße)
//  #/<liga>/teams/<teamId>   → Kader eines Teams (Starter / Bank / IR)
//  Datenformat ROSTERS_LIVE ist bei ESPN- (BWP) und Sleeper-Ligen (DOPE)
//  identisch — die Sync-Scripts sind die Plattform-Adapter.
// ============================================================

(function () {
  const POS_ORDER = ['QB', 'RB', 'WR', 'TE', 'FLEX', 'K', 'D/ST', 'DEF', 'DST'];
  const posRank = p => { const i = POS_ORDER.indexOf(p); return i < 0 ? 99 : i; };
  const byPos = (a, b) => (posRank(a.pos) - posRank(b.pos)) || String(a.name).localeCompare(String(b.name));
  const isIR = p => !p.isStarter && (p.slot === 'IR' || String(p.status || '').toUpperCase() === 'IR');

  function overview(ctx) {
    const { data, href, ui } = ctx;
    const e = ui.esc;
    const rosters = data.ROSTERS_LIVE || {};
    const recs = (data.TEAM_RECORDS_LIVE && data.TEAM_RECORDS_LIVE.records) || {};
    const teams = data.LEAGUE_TEAMS || [];
    const val = MFHFB.trade && data.TRADE_VALUES ? MFHFB.trade.valuer(data) : null;
    return `
      <div class="page-head">
        <h1 class="page-title display">🧍 Teams</h1>
        <div class="page-sub">${teams.length} Teams<span class="explain"> · Kader live von der Plattform synchronisiert</span></div>
      </div>
      <div class="team-grid">
        ${teams.map(t => `<a class="team-card" href="${href('teams', t.id)}">
          <span class="team-card-emoji">${e(t.emoji || '🏈')}</span>
          <span class="team-card-body">
            <span class="team-name">${e(t.name)}${((ctx.data.TEAM_NOTES || ctx.league.teamNotes || {})[t.id] || []).map(n => ` <span class="team-note-mark${n.cls ? ' ' + e(n.cls) : ''}" title="${e(n.text)}">${e(n.icon || '★')}</span>`).join('')}</span>
            ${t.owner ? `<span class="team-owner">${e(t.owner)}</span>` : ''}
          </span>
          <span class="team-card-meta">
            ${recs[t.id] ? `<span class="strong">${e(recs[t.id])}</span>` : ''}
            <span>${(rosters[t.id] || []).length} Spieler</span>
          </span>
        </a>`).join('')}
      </div>`;
  }

  // ---------- Bootleg Power Score fürs Fantasy-Team (FANTASY_POWER_SCORE) ----------
  //  Port von renderFantasyPowerScoreSection/_drawFantasyBootlegChart (BWP
  //  app.js): Rang je Kategorie unter allen Liga-Teams, Rang 1 = außen.
  //  Ansicht kumulativ/nur diese Woche, Werte Ø pro Woche oder Gesamt,
  //  Vergleich mit bis zu 2 weiteren Teams. SVG statt Chart.js.
  const fpsState = ctx => ({ mode: 'cumulative', week: null, fmt: 'avg', cmp: [], ...ctx.store.getJSON('fps', {}) });
  const r1 = v => Math.round(v * 10) / 10;

  function fpsBlock(ctx, teamId) {
    const { data, ui } = ctx;
    const e = ui.esc;
    const F = data.FANTASY_POWER_SCORE;
    if (!F || !F.weeks || !Object.keys(F.weeks).length) return '';
    const st = fpsState(ctx);
    const team = ui.teamIndex(data.LEAGUE_TEAMS);
    // Kumulativ zählt nur die Hauptrunde (wie Tabelle und Ranking), Einzelwochen gibt es alle
    const regEnd = ui.regEnd(ctx.league, data);
    const weeks = Object.keys(F.weeks).map(Number).filter(w => st.mode === 'weekly' || w <= regEnd).sort((a, b) => a - b);
    if (!weeks.length) return '';
    const week = weeks.includes(Number(st.week)) ? Number(st.week) : weeks[weeks.length - 1];
    const list = st.mode === 'weekly' ? F.weeks[week].weekly : F.weeks[week].cumulative;
    const n = list.length || (data.LEAGUE_TEAMS || []).length || 12;
    const ids = [teamId].concat((st.cmp || []).filter(x => x && x !== teamId)).slice(0, 3);
    const entries = ids.map(id => list.find(r => r.teamId === id)).filter(Boolean)
      .map(en => ({ ...en, games: st.mode === 'cumulative' ? (en.gamesPlayed || week) : 1 }));
    const cats = F.categories;
    const total = st.fmt === 'total' && st.mode === 'cumulative';
    const shown = (en, c) => en.values[c.key] == null ? null : total ? r1(en.values[c.key] * en.games) : en.values[c.key];
    const unit = c => total ? 'Gesamt' : c.unit;
    const empty = !entries.length || entries.every(en => cats.every(c => en.ranks[c.key] == null));
    const chart = empty ? `<div class="muted" style="padding:40px 10px;text-align:center">Für diese Woche liegen noch keine Werte vor.</div>`
      : MFHFB.charts.radar({
        axes: cats.map(c => ({ label: c.label })),
        series: entries.map(en => ({
          name: team(en.teamId).name,
          vals: cats.map(c => en.ranks[c.key] == null ? null : (n + 1 - en.ranks[c.key]) / n),
          tips: cats.map(c => en.ranks[c.key] == null ? 'kein Wert' : `${team(en.teamId).name} · ${c.label}: Rang ${en.ranks[c.key]} von ${n} (${shown(en, c)} ${unit(c)})`),
        })),
        label: 'Bootleg Power Score',
      }) + (entries.length > 1 ? MFHFB.charts.chips(entries.map(en => `${team(en.teamId).emoji || ''} ${team(en.teamId).name}`)) : '');
    const top = Math.ceil(n / 4);
    const avgRank = en => { const r = cats.map(c => en.ranks[c.key]).filter(x => x != null); return r.length ? r.reduce((a, b) => a + b, 0) / r.length : null; };
    const others = (data.LEAGUE_TEAMS || []).filter(t => t.id !== teamId);
    const picker = i => `<select class="tr-select" data-fcmp="${i}" aria-label="Vergleichsteam ${i + 1}"><option value="">＋ Vergleich${i ? ' 2' : ''}</option>${others.map(t => `<option value="${e(t.id)}"${(st.cmp || [])[i] === t.id ? ' selected' : ''}>${e(t.emoji || '')} ${e(t.name)}</option>`).join('')}</select>`;
    const seg = (key, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" class="seg-btn${st[key] === v ? ' active' : ''}" data-fset="${key}" data-val="${v}">${l}</button>`).join('')}</div>`;
    return `<div class="card nfl-ps">
      <div class="card-head"><h2>🎯 Bootleg Power Score</h2><span class="muted" style="font-size:12px">${st.mode === 'weekly' ? `Nur Woche ${week}` : `Kumulativ bis Woche ${week}`} · Rang unter ${n} Teams</span></div>
      <div class="controls" style="padding:10px 14px 0">
        ${seg('mode', [['cumulative', 'Kumulativ'], ['weekly', 'Nur diese Woche']])}
        <select class="tr-select" data-fweek aria-label="Woche">${weeks.map(w => `<option value="${w}"${w === week ? ' selected' : ''}>Woche ${w}</option>`).join('')}</select>
        ${st.mode === 'cumulative' ? seg('fmt', [['avg', 'Ø pro Woche'], ['total', 'Gesamt']]) : ''}
        ${picker(0)}${picker(1)}
      </div>
      <div class="nfl-ps-grid">
        <div class="nfl-ps-radar">${chart}</div>
        <div class="table-wrap"><table class="table compact">
          <thead><tr><th>Kategorie</th>${entries.map((en, i) => `<th class="num"><i class="cs-sw ${MFHFB.charts.SEL[i]}"></i>${e(team(en.teamId).emoji || '')}${entries.length === 1 ? ' ' + e(team(en.teamId).name) : ''}</th>`).join('')}</tr></thead>
          <tbody>${cats.map(c => `<tr><td><b>${e(c.label)}</b><small class="muted"> ${e(unit(c))}</small></td>${entries.map(en => { const r = en.ranks[c.key]; return `<td class="num"><span class="nfl-rk ${r != null && r <= top ? 'top' : r != null && r > n - top ? 'low' : ''}">${r != null ? '#' + r : '—'}</span><small class="muted">${shown(en, c) != null ? e(shown(en, c)) : ''}</small></td>`; }).join('')}</tr>`).join('')}
            <tr class="nfl-avg"><td><b>Ø Rang</b></td>${entries.map(en => { const a = avgRank(en); return `<td class="num strong">${a != null ? a.toFixed(1).replace('.', ',') : '—'}</td>`; }).join('')}</tr></tbody>
        </table></div>
      </div>
      <div class="cs-foot explain">Rang 1 = außen im Netz (bei „Points Allowed“ = am wenigsten zugelassen). Points by QB/RB/WR/TE = Starter-Punkte der Position, FLEX zählt zur echten Position.</div>
    </div>`;
  }

  // ---------- Kaderwert + eigene Picks ----------
  const fmtV = n => Math.round(n).toLocaleString('de-DE');
  function valueBlock(ctx, t, players, val) {
    const { data, ui, href } = ctx;
    const e = ui.esc;
    const teams = data.LEAGUE_TEAMS || [];
    const rosterValue = id => ((data.ROSTERS_LIVE || {})[id] || []).reduce((s, p) => { const v = val && val.player(p.name); return s + (v ? v.avg : 0); }, 0);
    const d = MFHFB.draft ? MFHFB.draft.normalize(data) : null;
    const years = d && d.season ? Object.keys(d.future).map(Number).filter(y => y > (d.hasResults ? d.season : d.season - 1)).sort((a, b) => a - b) : [];
    const rounds = d ? MFHFB.draft.futureRounds(ctx.league, d) : [];
    const picksOf = name => years.flatMap(y => MFHFB.draft.picksHeld(d, teams, name, y, rounds).map(p => ({ ...p, year: y, value: val ? val.pickValue(y, p.round, p.origin) : null, slot: val ? val.pickLabel(y, p.round, p.origin) : null })));
    const pickValue = name => picksOf(name).reduce((s, p) => s + (p.value || 0), 0);
    if (!val && !years.length) return '';
    const rank = (fn) => { const arr = teams.map(x => ({ id: x.id, v: fn(x) })).sort((a, b) => b.v - a.v); return arr.findIndex(x => x.id === t.id) + 1; };
    const rv = val ? rosterValue(t.id) : null, pv = val && years.length ? pickValue(t.name) : null;
    const mine = years.length ? picksOf(t.name) : [];
    const tiles = [
      rv != null && `<div class="stat"><div class="stat-label">Kaderwert</div><div class="stat-value display">${fmtV(rv)}</div><div class="stat-sub">${rank(x => rosterValue(x.id))}. von ${teams.length}</div></div>`,
      pv != null && `<div class="stat"><div class="stat-label">Pick-Wert ${years[0]}–${years[years.length - 1]}</div><div class="stat-value display">${fmtV(pv)}</div><div class="stat-sub">${rank(x => pickValue(x.name))}. von ${teams.length}</div></div>`,
      rv != null && pv != null && `<div class="stat"><div class="stat-label">Gesamt</div><div class="stat-value display">${fmtV(rv + pv)}</div><div class="stat-sub">${rank(x => rosterValue(x.id) + pickValue(x.name))}. von ${teams.length}</div></div>`,
    ].filter(Boolean).join('');
    return `${tiles ? `<div class="stat-row ro-stats">${tiles}</div>` : ''}
      ${mine.length || years.length ? `<div class="card ro-picks"><div class="card-head"><h2>🎟️ Meine Picks</h2><a href="${href('futurepicks')}">Alle Teams →</a></div>
        <div class="ro-picks-body">${years.map(y => { const ps = mine.filter(p => p.year === y).sort((a, b) => rounds.indexOf(a.round) - rounds.indexOf(b.round) || String(a.slot || '').localeCompare(String(b.slot || ''))); return `<div class="ro-year"><b>${y}</b>${ps.length ? ps.map(p => `<span class="ro-pick${p.isOwn ? '' : ' via'}" title="${p.value != null ? 'Wert ' + fmtV(p.value) : ''}">${e(p.slot || p.round)}${p.isOwn ? '' : ` <small>via ${e((teams.find(x => x.name === p.origin) || {}).emoji || p.origin)}</small>`}</span>`).join('') : '<span class="muted">keine</span>'}</div>`; }).join('')}
        ${(() => { const gone = years.flatMap(y => rounds.filter(r => !mine.some(p => p.year === y && p.round === r && p.isOwn)).map(r => `${y} ${r}`)); return gone.length ? `<div class="ro-gone muted">Abgegeben: ${gone.map(e).join(', ')}</div>` : ''; })()}
        </div></div>` : ''}`;
  }

  function roster(ctx) {
    const { data, params, href, ui } = ctx;
    const e = ui.esc;
    const team = ui.teamIndex(data.LEAGUE_TEAMS);
    const t = team(params[0]);
    const players = (data.ROSTERS_LIVE || {})[params[0]];
    if (!players) return ui.empty('Team nicht gefunden', 'Zurück zur Team-Übersicht und neu wählen.', '🧍');
    const rec = ((data.TEAM_RECORDS_LIVE && data.TEAM_RECORDS_LIVE.records) || {})[params[0]];

    const groups = [
      { label: 'Starter', rows: players.filter(p => p.isStarter).sort(byPos) },
      { label: 'Bank', rows: players.filter(p => !p.isStarter && !isIR(p)).sort(byPos) },
      { label: 'IR', rows: players.filter(isIR).sort(byPos) },
    ].filter(g => g.rows.length);

    const teams = data.LEAGUE_TEAMS || [];
    const val = MFHFB.trade && data.TRADE_VALUES ? MFHFB.trade.valuer(data, MFHFB.draft.pickSlots(ctx)) : null;
    const PR = MFHFB.nflMatchupEngine.projections(data.PLAYER_PROJECTIONS); // Projektion dieser Woche
    const projCell = p => { const x = PR.get(p.name, p.pos), v = PR.inWeek(x, PR.week); return v ? ui.num(v) : `<span class="muted"${x && x.out ? ' title="fällt für den Rest der Saison aus"' : ''}>–</span>`; };
    return `
      <div class="page-head">
        <a class="back" href="${href('teams')}">← Alle Teams</a>
        <h1 class="page-title display">${e(t.emoji || '')} ${e(t.name)}</h1>
        <div class="page-sub">${t.owner ? e(t.owner) + ' · ' : ''}${rec ? 'Record ' + e(rec) + ' · ' : ''}${players.length} Spieler</div>
      </div>
      ${((ctx.data.TEAM_NOTES || ctx.league.teamNotes || {})[t.id] || []).map(n => `<div class="note team-note${n.cls ? ' ' + e(n.cls) : ''}"><span class="team-note-mark${n.cls ? ' ' + e(n.cls) : ''}">${e(n.icon || '★')}</span> ${n.short && n.text.startsWith(n.short) ? `<b>${e(n.short)}</b>${e(n.text.slice(n.short.length))}` : `<b>${e(n.short || '')}</b> · ${e(n.text)}`}${n.page ? ` <a href="${href(n.page)}">Mehr →</a>` : ''}</div>`).join('')}
      <div class="chip-row" aria-label="Team wechseln">
        ${teams.map(x => `<a class="chip-link${x.id === t.id ? ' active' : ''}" href="${href('teams', x.id)}" title="${e(x.name)}">${e(x.emoji || '🏈')}</a>`).join('')}
      </div>
      ${valueBlock(ctx, t, players, val)}
      ${groups.map(g => `
        <h2 class="group-title">${g.label} <span>${g.rows.length}</span></h2>
        <div class="table-wrap">
          <table class="table roster">
            <thead><tr><th class="pos-col">Pos</th><th>Spieler</th>${val ? '<th class="num val-col" title="Dynasty-Wert (Quellen-Mix, siehe Trade Analyzer)">Wert</th>' : ''}${PR.week ? `<th class="num proj-col" title="Projektion für Woche ${PR.week}, Mittel aus Sleeper und ESPN mit eurem Scoring. – = kein Einsatz erwartet."><span class="w-long">Proj. </span>W${PR.week}</th>` : ''}<th class="nfl-col">NFL</th>${data.MATCHUP_ADVANTAGE ? `<th class="ma-col" title="Gegner-Rang bei zugelassenen Fantasy-Punkten an diese Position (Details: NFL → Matchup Advantage)">Matchup W${MFHFB.nfl.ma.upcomingWeek(data.MATCHUP_ADVANTAGE)}</th>` : ''}<th class="st-col">Status</th></tr></thead>
            <tbody>${g.rows.map(p => `<tr>
              <td class="pos-col"><span class="pos pos-${e(String(p.pos).replace(/[^A-Z]/gi, ''))}">${e(p.pos)}</span></td>
              <td class="strong">${e(p.name)}${p.status ? `<span class="status-tag st-inline">${e(p.status)}</span>` : ''}${p.nfl ? `<div class="ma-inline"><small class="muted">${e(p.nfl)}</small>${data.MATCHUP_ADVANTAGE ? ' ' + MFHFB.nfl.ma.badgeFor(data.MATCHUP_ADVANTAGE, p.pos, p.nfl, MFHFB.nfl.ma.upcomingWeek(data.MATCHUP_ADVANTAGE)) : ''}</div>` : ''}</td>
              ${val ? `<td class="num val-col">${(() => { const v = val.player(p.name); return v ? fmtV(v.avg) : '<span class="muted">–</span>'; })()}</td>` : ''}
              ${PR.week ? `<td class="num proj-col">${projCell(p)}</td>` : ''}
              <td class="nfl-col">${p.nfl ? `<a class="nfl-team" href="${href('nflteams', MFHFB.nfl.teams.canon(p.nfl))}" style="--tc:${MFHFB.nfl.teams.color(p.nfl)}"><b>${e(p.nfl)}</b></a>` : ''}</td>
              ${data.MATCHUP_ADVANTAGE ? `<td class="ma-col">${p.nfl ? MFHFB.nfl.ma.badgeFor(data.MATCHUP_ADVANTAGE, p.pos, p.nfl, MFHFB.nfl.ma.upcomingWeek(data.MATCHUP_ADVANTAGE)) : ''}</td>` : ''}
              <td class="st-col">${p.status ? `<span class="status-tag">${e(p.status)}</span>` : ''}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>`).join('')}
      ${fpsBlock(ctx, params[0])}`;
  }

  MFHFB.pages.register({
    id: 'teams',
    section: 'teams',
    label: 'Teams & Roster',
    icon: '🧍',
    applies: { sport: ['nfl'] },
    data: ['teams', 'rosters-live', '?projections', '?fantasy-power-score', '?sport:matchup-advantage', '?sport:trade-values', '?draft', '?trades',
      '?weekly-scores', '?schedule', '?league-info', '?playoff-scores', '?max-pf'], // für die Plätze im nächsten Draft (MFHFB.draft.SLOT_DATA)
    title: ({ data, params, ui }) => params[0] ? ui.teamIndex(data.LEAGUE_TEAMS)(params[0]).name : 'Teams',
    render(ctx) { return ctx.params[0] ? roster(ctx) : overview(ctx); },
    mount(root, ctx) {
      const save = patch => { ctx.store.setJSON('fps', { ...fpsState(ctx), ...patch }); ctx.refresh(); };
      root.querySelectorAll('[data-fset]').forEach(b => b.addEventListener('click', () => save({ [b.dataset.fset]: b.dataset.val })));
      const w = root.querySelector('[data-fweek]');
      if (w) w.addEventListener('change', () => save({ week: Number(w.value) }));
      root.querySelectorAll('[data-fcmp]').forEach(sel => sel.addEventListener('change', () => {
        const cmp = (fpsState(ctx).cmp || []).slice(0, 2); cmp[Number(sel.dataset.fcmp)] = sel.value || null; save({ cmp });
      }));
    },
  });
})();
