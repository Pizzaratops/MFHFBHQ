// ============================================================
//  Tools: Dynasty (NFL, Dynasty-Ligen)
// ============================================================
//  #/<liga>/dynastyboard            → Dynasty Board (Mix aus mehreren Quellen)
//  #/<liga>/dynrolling              → Dynasty-Verlauf (zwei Stände pro Saison seit 2021)
//  #/<liga>/teamaverages            → Team-Schnitt + Kaderwert
//
//  Daten: DYNASTY_BOARD (avg = Platz im Mix, src = Platz je Quelle laut
//  DYNASTY_BOARD_META.sources), DYNASTY_ROLLING (Stände mit season und phase
//  "start"/"end"), TRADE_VALUES (für Kaderwert), ROSTERS_LIVE (wer hält wen).
//  Board und Verlauf schreibt sports/nfl/scripts/snapshot-dynasty.js zum Start
//  und zum Ende der Regular Season, bewusst nicht öfter.
//  Die Trend-Schätzung ist eine lineare Regression über die letzten ≤4 Werte.
// ============================================================

(function () {
  const POS = ['ALL', 'QB', 'RB', 'WR', 'TE'];
  const SEL = ['sel-1', 'sel-2', 'sel-3'];
  const normKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

  // Spieler → Liga-Team (aus den Live-Kadern)
  function ownerIndex(data) {
    const byKey = new Map();
    const teams = {}; (data.LEAGUE_TEAMS || []).forEach(t => { teams[t.id] = t; });
    Object.entries(data.ROSTERS_LIVE || {}).forEach(([id, list]) => (list || []).forEach(p => byKey.set(normKey(p.name), teams[id] || { id, name: id })));
    return name => byKey.get(normKey(name)) || null;
  }

  // ---------- Dynasty Board ----------
  const boardMeta = data => data.DYNASTY_BOARD_META || { sources: [] };
  const deDate = iso => String(iso).split('-').reverse().join('.');
  const boardCols = data => [
    { key: 'avg', label: '#', title: 'Platz im Mix aller Quellen', num: true }, { key: 'name', label: 'Spieler' }, { key: 'pos', label: 'Pos' },
    { key: 'owner', label: 'Liga-Team' },
    ...boardMeta(data).sources.map((q, i) => ({ key: 'src' + i, i, label: q.short || q.name, title: `Platz bei ${q.name}`, num: true })),
    { key: 'n', label: 'Quellen', title: 'In so vielen Quellen gelistet', num: true },
  ];
  function boardState(ctx) {
    const st = { sort: 'avg', pos: 'ALL', free: false, q: '', ...ctx.store.getJSON('dynboard', {}) };
    if (!boardCols(ctx.data).some(c => c.key === st.sort)) st.sort = 'avg'; // gemerkte Spalte gibt es nicht mehr
    return st;
  }

  function boardRows(ctx, st) {
    const owner = ownerIndex(ctx.data);
    const q = normKey(st.q);
    let rows = (ctx.data.DYNASTY_BOARD || [])
      .filter(p => st.pos === 'ALL' || p.pos === st.pos)
      .map(p => ({ ...p, _owner: owner(p.name) }))
      .filter(p => !st.free || !p._owner)
      .filter(p => !q || normKey(p.name).includes(q));
    const k = st.sort, col = boardCols(ctx.data).find(c => c.key === k), val = p => (col.i != null ? p.src[col.i] : p[k]);
    rows.sort((a, b) => {
      if (k === 'name') return a.name.localeCompare(b.name);
      if (k === 'pos') return String(a.pos).localeCompare(String(b.pos)) || a.avg - b.avg;
      if (k === 'owner') return String(a._owner ? a._owner.name : '~').localeCompare(String(b._owner ? b._owner.name : '~')) || a.avg - b.avg;
      const av = val(a), bv = val(b);
      if (av == null && bv == null) return a.avg - b.avg;
      if (av == null) return 1;
      if (bv == null) return -1;
      return (k === 'n' ? bv - av : av - bv) || a.avg - b.avg;
    });
    return rows;
  }

  function boardBody(ctx, st) {
    const { ui, href, data } = ctx;
    const e = ui.esc;
    const rows = boardRows(ctx, st), total = boardMeta(data).sources.length;
    const shown = rows.slice(0, 300);
    const body = shown.map(p => `<tr>
      <td class="num strong">${p.avg}</td>
      <td class="strong">${e(p.name)} <small class="muted">${e(p.team || '')}</small></td>
      <td><span class="pos pos-${e(p.pos)}">${e(p.pos)}</span></td>
      <td>${p._owner ? `<a class="team-cell" href="${href('teams', p._owner.id)}"><span class="team-emoji">${e(p._owner.emoji || '')}</span><span>${e(p._owner.name)}</span></a>` : '<span class="avail">verfügbar</span>'}</td>
      ${p.src.map(r => `<td class="num">${r ?? '—'}</td>`).join('')}
      <td class="num muted">${p.n}/${total}</td>
    </tr>`).join('');
    return { body: body || `<tr><td colspan="${boardCols(data).length}">${ui.empty('Keine Treffer', 'Filter oder Suche anpassen.', '🔎')}</td></tr>`, count: rows.length, shown: shown.length };
  }

  function boardPage(ctx) {
    const { data, ui } = ctx;
    const e = ui.esc;
    if (!(data.DYNASTY_BOARD || []).length) return ui.empty('Kein Dynasty Board', 'DYNASTY_BOARD fehlt für diese Liga.', '🏆');
    const st = boardState(ctx), M = boardMeta(data);
    const { body, count, shown } = boardBody(ctx, st);
    return `
      <div class="page-head">
        <h1 class="page-title display">🏆 Dynasty Board</h1>
        <div class="page-sub">${e(M.label)} (Stand ${deDate(M.date)}) · ${data.DYNASTY_BOARD.length} Spieler</div>
        <div class="page-sub explain"># = Platz im Mix aus ${M.sources.length} Quellen, dieselbe Mischung wie im Trade Analyzer. Die Spalten daneben zeigen den Platz in der jeweiligen Quelle.</div>
        <div class="page-sub explain">Neu zum Start und zum Ende der Regular Season. Beide Stände bleiben im Dynasty-Verlauf stehen.</div>
      </div>
      <div class="controls">
        <div class="seg" role="group">${POS.map(p => `<button type="button" class="seg-btn${st.pos === p ? ' active' : ''}" data-pos="${p}" aria-pressed="${st.pos === p}">${p === 'ALL' ? 'Alle' : p}</button>`).join('')}</div>
        <div class="seg" role="group"><button type="button" class="seg-btn${st.free ? ' active' : ''}" data-free aria-pressed="${st.free}">Nur verfügbare</button></div>
        <input type="search" class="search" placeholder="Spieler suchen …" value="${e(st.q)}" data-q aria-label="Spieler suchen">
      </div>
      <div class="page-sub" data-count style="margin-bottom:8px">${count} Treffer${count > shown ? `, die ersten ${shown} angezeigt` : ''}</div>
      <div class="table-wrap"><table class="table compact sortable">
        <thead><tr>${boardCols(data).map(c => `<th class="${c.num ? 'num' : ''}"${c.title ? ` title="${e(c.title)}"` : ''}><button type="button" class="th-sort${st.sort === c.key ? ' on' : ''}" data-sort="${c.key}">${e(c.label)}${st.sort === c.key ? ' ▲' : ''}</button></th>`).join('')}</tr></thead>
        <tbody data-body>${body}</tbody>
      </table></div>
      <div class="page-sub">Quellen: ${M.sources.map(q => `<a href="${e(q.url)}" target="_blank" rel="noopener">${q.key === 'ra' ? 'Values by RosterAudit.com' : e(q.name)}</a>`).join(' · ')}</div>`;
  }

  function boardMount(root, ctx) {
    const save = patch => { ctx.store.setJSON('dynboard', { ...boardState(ctx), ...patch }); ctx.refresh(); };
    root.querySelectorAll('[data-pos]').forEach(b => b.addEventListener('click', () => save({ pos: b.dataset.pos })));
    root.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => save({ sort: b.dataset.sort })));
    const free = root.querySelector('[data-free]');
    if (free) free.addEventListener('click', () => save({ free: !boardState(ctx).free }));
    const q = root.querySelector('[data-q]');
    if (q) q.addEventListener('input', () => {
      // Nur Tabelle neu zeichnen (Fokus im Suchfeld bleibt)
      const st = { ...boardState(ctx), q: q.value };
      ctx.store.setJSON('dynboard', st);
      const { body, count, shown } = boardBody(ctx, st);
      root.querySelector('[data-body]').innerHTML = body;
      root.querySelector('[data-count]').textContent = `${count} Treffer${count > shown ? `, die ersten ${shown} angezeigt` : ''}`;
    });
  }

  // ---------- Dynasty-Verlauf ----------
  // Spieler über normKey verbunden (mal mit, mal ohne „Jr.“); Name und Position aus dem jüngsten Stand
  function rollingModel(data) {
    const snaps = (data.DYNASTY_ROLLING || []).map(s => ({ ...s, rank: new Map(s.rankings.map(p => [normKey(p.name), p.avg])) }));
    const info = new Map();
    snaps.forEach(s => s.rankings.forEach(p => info.set(normKey(p.name), p)));
    const players = [...info].map(([key, p]) => {
      const ranks = snaps.map(s => s.rank.get(key) ?? null);
      return { key, name: p.name, pos: p.pos, ranks, latest: ranks[ranks.length - 1] };
    });
    return { snaps, seasons: [...new Set(snaps.map(s => s.season))], players };
  }

  // Lineare Regression über die letzten ≤4 Werte
  function predictNext(values) {
    const pts = [];
    values.forEach((v, i) => { if (v !== null) pts.push([i, v]); });
    if (pts.length < 2) return null;
    const r = pts.slice(-4), n = r.length;
    const sx = r.reduce((s, p) => s + p[0], 0), sy = r.reduce((s, p) => s + p[1], 0);
    const sxy = r.reduce((s, p) => s + p[0] * p[1], 0), sxx = r.reduce((s, p) => s + p[0] * p[0], 0);
    const den = n * sxx - sx * sx;
    if (den === 0) return null;
    const slope = (n * sxy - sx * sy) / den, icpt = (sy - slope * sx) / n;
    return Math.max(1, Math.round(slope * (pts[pts.length - 1][0] + 1) + icpt));
  }

  const rollState = ctx => ({ sel: [], pos: 'ALL', q: '', ...ctx.store.getJSON('dynroll', {}) });
  const rollSel = (st, model) => st.sel.map(normKey).filter(k => model.players.some(p => p.key === k)).slice(0, 3);

  // Ein Feld je Saison mit zwei Punkten: links Saisonstart (hohl), rechts Saisonende (gefüllt)
  function lineChart(ctx, model, sel, width) {
    const e = ctx.ui.esc;
    const players = sel.map(k => model.players.find(p => p.key === k)).filter(Boolean);
    const vals = players.flatMap(p => p.ranks.filter(v => v != null));
    if (!vals.length) return '';
    const padL = 40, padR = 14, top = 12, bottom = 28, height = width < 560 ? 270 : 320;
    let lo = Math.min(...vals), hi = Math.max(...vals);
    const pad = Math.max(3, Math.round((hi - lo) * 0.08));
    lo = Math.max(1, lo - pad); hi += pad;
    const bw = (width - padL - padR) / model.seasons.length, floor = height - bottom;
    const x = i => padL + bw * (model.seasons.indexOf(model.snaps[i].season) + (model.snaps[i].phase === 'end' ? 0.75 : 0.25));
    const y = v => top + ((v - lo) / Math.max(1, hi - lo)) * (floor - top); // Rang 1 oben
    const step = [1, 2, 5, 10, 20, 25, 50, 100].find(s => (hi - lo) / s <= 6) || 200;
    const ticks = [lo]; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) if (v - lo >= step / 2) ticks.push(v);
    const bands = model.seasons.map((yr, k) => `${k % 2 ? '' : `<rect class="lc-band" x="${(padL + k * bw).toFixed(1)}" y="${top - 6}" width="${bw.toFixed(1)}" height="${floor - top + 12}" rx="6"/>`}<text class="lc-tick" x="${(padL + (k + 0.5) * bw).toFixed(1)}" y="${height - 6}" text-anchor="middle">${yr}</text>`).join('');
    const grid = ticks.map(v => `<line class="lc-grid" x1="${padL}" x2="${width - padR}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text class="lc-tick" x="${padL - 7}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">#${v}</text>`).join('');
    const r = width < 560 ? 4.5 : 5.5;
    const lines = players.map((p, k) => {
      const pts = p.ranks.map((v, i) => (v == null ? null : [x(i), y(v), v, i])).filter(Boolean);
      const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
      return `<g class="bump-line ${SEL[k]}" data-team="${p.key}"><path d="${d}"/>${pts.map(q => {
        const s = model.snaps[q[3]], c = `cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}"`;
        return `<circle class="lc-pt${s.phase === 'end' ? '' : ' start'}" ${c} r="${r}"/><circle class="bump-hit" ${c} r="12" data-team="${p.key}" data-tip="${e(`${p.name} · ${s.label}: #${q[2]}`)}"/>`;
      }).join('')}</g>`;
    }).join('');
    return `<svg class="bump" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Dynasty-Rang je Saisonstart und Saisonende">${bands}${grid}${lines}</svg>`;
  }

  function rollingList(ctx, model, st) {
    const e = ctx.ui.esc;
    const q = normKey(st.q), sel = rollSel(st, model);
    return model.players
      .filter(p => (st.pos === 'ALL' || p.pos === st.pos) && (!q || p.key.includes(q)))
      .sort((a, b) => (a.latest ?? 9999) - (b.latest ?? 9999))
      .slice(0, 150)
      .map(p => { const k = sel.indexOf(p.key); return `<button type="button" class="dr-item${k > -1 ? ' on ' + SEL[k] : ''}" data-pick="${p.key}" aria-pressed="${k > -1}">
        <span class="dr-rank">${p.latest ?? '–'}</span><span class="dr-name">${e(p.name)}</span><span class="pos pos-${e(p.pos)}">${e(p.pos)}</span></button>`; })
      .join('') || '<div class="muted" style="padding:12px">Keine Treffer.</div>';
  }

  function rollingPage(ctx) {
    const { data, ui, href } = ctx;
    const e = ui.esc;
    const model = rollingModel(data);
    if (!model.snaps.length) return ui.empty('Keine Stände', 'DYNASTY_ROLLING fehlt für diese Liga.', '📈');
    const st = rollState(ctx);
    const sel = rollSel(st, model);
    const owner = ownerIndex(data);
    const players = sel.map(k => model.players.find(p => p.key === k));
    const last = model.snaps[model.snaps.length - 1];

    const cards = players.map((p, k) => {
      const v = p.ranks.filter(x => x != null);
      const best = Math.min(...v), worst = Math.max(...v), avg = Math.round(v.reduce((a, b) => a + b, 0) / v.length);
      const pred = predictNext(p.ranks), o = owner(p.name);
      return `<div class="card dr-card ${SEL[k]}">
        <div class="dr-card-head"><span class="bump-dot ${SEL[k]}">●</span> <b>${e(p.name)}</b> <span class="pos pos-${e(p.pos)}">${e(p.pos)}</span>
          ${o ? `<a class="team-cell dr-owner" href="${href('teams', o.id)}">${e(o.emoji || '')} ${e(o.name)}</a>` : '<span class="avail">verfügbar</span>'}
          <button type="button" class="dr-x no-share" data-pick="${p.key}" aria-label="${e(p.name)} entfernen">✕</button></div>
        <div class="dr-stats">
          <div><span>Aktuell</span><b>${p.latest != null ? '#' + p.latest : '–'}</b></div><div><span>Bestes</span><b>#${best}</b></div>
          <div><span>Schlechtestes</span><b>#${worst}</b></div><div><span>Schnitt</span><b>#${avg}</b></div>
          <div><span>Stände</span><b>${v.length}/${p.ranks.length}</b></div>
          ${pred != null ? `<div title="Grober Trend für den nächsten Stand aus den letzten vier Ständen, keine echte Prognose"><span>Trend</span><b>~#${pred}</b></div>` : ''}
        </div>
      </div>`;
    }).join('');

    // Eine Zeile je Saison, je Spieler Start und Ende nebeneinander
    const cell = (p, yr, phase) => { const i = model.snaps.findIndex(s => s.season === yr && s.phase === phase); return `<td class="num"${i > -1 ? ` title="${e(model.snaps[i].label)}, Stand ${deDate(model.snaps[i].date)}"` : ''}>${i > -1 ? p.ranks[i] ?? '—' : ''}</td>`; };
    const table = () => `<div class="table-wrap"><table class="table compact dr-table">
      <thead><tr><th rowspan="2">Saison</th>${players.map((p, k) => `<th colspan="2" class="dr-th ${SEL[k]}">${e(p.name)}</th>`).join('')}</tr>
        <tr>${players.map(() => '<th class="num">Start</th><th class="num">Ende</th>').join('')}</tr></thead>
      <tbody>${model.seasons.map(yr => `<tr><td class="strong">${yr}</td>${players.map(p => cell(p, yr, 'start') + cell(p, yr, 'end')).join('')}</tr>`).join('')}</tbody></table></div>`;

    return `
      <div class="page-head">
        <h1 class="page-title display">📈 Dynasty-Verlauf</h1>
        <div class="page-sub">Dynasty-Rang seit ${model.seasons[0]}, zwei Stände pro Saison: Start und Ende der Regular Season<span class="explain"> · bis zu 3 Spieler vergleichen</span></div>
        <div class="page-sub explain">Zuletzt: ${e(last.label)} (Stand ${deDate(last.date)}).</div>
        <div class="page-sub explain">Saisonstart 2021 bis 2026: eigene hochgeladene Ranglisten. Saisonende 2021 bis 2025: Archiv von FantasyPros. Ab Saisonende 2026: Mix aus mehreren Quellen wie im Dynasty Board.</div>
      </div>
      <div class="dr-layout">
        <aside class="card dr-side">
          <div class="dr-side-top">
            <input type="search" class="search" placeholder="Spieler suchen …" value="${e(st.q)}" data-q aria-label="Spieler suchen">
            <div class="seg" role="group">${POS.map(p => `<button type="button" class="seg-btn${st.pos === p ? ' active' : ''}" data-pos="${p}">${p === 'ALL' ? 'Alle' : p}</button>`).join('')}</div>
          </div>
          <div class="dr-list" data-list>${rollingList(ctx, model, st)}</div>
        </aside>
        <div class="dr-main">
          ${players.length ? `<div class="dr-share" data-share="Dynasty-Verlauf" data-share-width="780"><div class="dr-cards">${cards}</div>
            <div class="card lc-card"><div class="bump-wrap" data-lc></div><div class="bump-tip" hidden></div>
              <div class="lc-legend"><span><i class="start"></i> Saisonstart</span><span><i></i> Saisonende</span></div></div>
            ${table()}</div>`
            : ui.empty('Spieler auswählen', 'Links einen oder bis zu drei Spieler antippen, um ihren Dynasty-Rang-Verlauf zu sehen.', '📈')}
        </div>
      </div>`;
  }

  function rollingMount(root, ctx) {
    const model = rollingModel(ctx.data);
    const save = patch => { ctx.store.setJSON('dynroll', { ...rollState(ctx), ...patch }); ctx.refresh(); };
    const bindPicks = scope => scope.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
      const cur = rollSel(rollState(ctx), model), k = b.dataset.pick;
      save({ sel: cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k].slice(-3) });
    }));
    bindPicks(root);
    root.querySelectorAll('[data-pos]').forEach(b => b.addEventListener('click', () => save({ pos: b.dataset.pos })));
    const q = root.querySelector('[data-q]'), list = root.querySelector('[data-list]');
    if (q) q.addEventListener('input', () => {
      const st = { ...rollState(ctx), q: q.value };
      ctx.store.setJSON('dynroll', st);
      list.innerHTML = rollingList(ctx, model, st);
      bindPicks(list);
    });
    const wrap = root.querySelector('[data-lc]');
    if (wrap) {
      const sel = rollSel(rollState(ctx), model);
      MFHFB.charts.responsive(wrap, w => lineChart(ctx, model, sel, w));
      MFHFB.charts.bumpInteract(wrap, root.querySelector('.lc-card .bump-tip'));
    }
  }

  // ---------- Team-Schnitt + Kaderwert ----------
  function averagesPage(ctx) {
    const { data, ui, href } = ctx;
    const e = ui.esc;
    const dyn = new Map((data.DYNASTY_BOARD || []).map(p => [normKey(p.name), p.avg]));
    const val = new Map((data.TRADE_VALUES || []).map(p => [normKey(p.name), p.avg]));
    const sortBy = ctx.store.get('teamavg:sort') || 'rank';
    const rows = (data.LEAGUE_TEAMS || []).map(team => {
      const players = ((data.ROSTERS_LIVE || {})[team.id] || []).filter(p => !['K', 'DST', 'D/ST'].includes(String(p.pos || '').split('/')[0].toUpperCase()));
      const withDyn = players.map(p => ({ ...p, dyn: dyn.get(normKey(p.name)) ?? null, v: val.get(normKey(p.name)) || 0 }));
      const ranked = withDyn.filter(p => p.dyn != null);
      const starters = ranked.filter(p => p.isStarter === true);
      const avgOf = l => (l.length ? l.reduce((s, p) => s + p.dyn, 0) / l.length : null);
      const top = withDyn.slice().sort((a, b) => b.v - a.v)[0];
      return { team, n: ranked.length, all: avgOf(ranked), start: avgOf(starters), value: withDyn.reduce((s, p) => s + p.v, 0), top };
    });
    rows.sort(sortBy === 'value' ? (a, b) => b.value - a.value : (a, b) => (a.all ?? 9999) - (b.all ?? 9999));
    const maxV = Math.max(1, ...rows.map(r => r.value));
    return `
      <div class="page-head">
        <h1 class="page-title display">📐 Team-Schnitt</h1>
        <div class="page-sub explain">Ø Dynasty-Rang des Kaders (ohne K/DST, niedriger = besser) und Kaderwert (Summe der Trade-Werte, siehe Trade Analyzer)</div>
      </div>
      <div class="controls"><div class="seg" role="group">
        <button type="button" class="seg-btn${sortBy === 'rank' ? ' active' : ''}" data-sort="rank">Nach Ø Rang</button>
        <button type="button" class="seg-btn${sortBy === 'value' ? ' active' : ''}" data-sort="value">Nach Kaderwert</button>
      </div></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th class="num">#</th><th>Team</th><th class="num">Ø Kader</th><th class="num">Ø Starter</th><th>Kaderwert</th><th>Wertvollster Spieler</th><th class="num">Erfasst</th></tr></thead>
        <tbody>${rows.map((r, i) => `<tr>
          <td class="num rank">${i + 1}</td>
          <td><a class="team-cell" href="${href('teams', r.team.id)}"><span class="team-emoji">${e(r.team.emoji || '')}</span><span><span class="team-name">${e(r.team.name)}</span>${r.team.owner ? `<span class="team-owner">${e(r.team.owner)}</span>` : ''}</span></a></td>
          <td class="num strong">${r.all != null ? ui.num(r.all) : '—'}</td>
          <td class="num">${r.start != null ? ui.num(r.start) : '—'}</td>
          <td><span class="val-bar"><span style="width:${Math.round(r.value / maxV * 100)}%"></span></span> <span class="val-num">${Math.round(r.value).toLocaleString('de-DE')}</span></td>
          <td>${r.top && r.top.v ? `${e(r.top.name)} <small class="muted">${Math.round(r.top.v).toLocaleString('de-DE')}</small>` : '—'}</td>
          <td class="num muted">${r.n}</td>
        </tr>`).join('')}</tbody>
      </table></div>`;
  }

  const A = { sport: ['nfl'], format: ['Dynasty'] };
  MFHFB.pages.register({ id: 'dynastyboard', section: 'dynasty', label: 'Dynasty Board', icon: '🏆', applies: A, data: ['teams', 'rosters-live', 'sport:dynasty-board'], render: boardPage, mount: boardMount });
  MFHFB.pages.register({ id: 'dynrolling', section: 'dynasty', label: 'Dynasty-Verlauf', icon: '📈', applies: A, data: ['teams', 'rosters-live', 'sport:dynasty-rolling'], render: rollingPage, mount: rollingMount });
  MFHFB.pages.register({
    id: 'teamaverages', section: 'dynasty', label: 'Team-Schnitt', icon: '📐', applies: A, data: ['teams', 'rosters-live', 'sport:dynasty-board', 'sport:trade-values'],
    render: averagesPage,
    mount(root, ctx) { root.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => { ctx.store.set('teamavg:sort', b.dataset.sort); ctx.refresh(); })); },
  });
})();
