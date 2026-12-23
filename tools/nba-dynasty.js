// ============================================================
//  Tool (NBA, Dynasty): Dynasty-Rankings + Verlauf + Hashtag
// ============================================================
//  #/<liga>/dynrank[/verlauf|/hashtag|/matt]
//
//  Port von js/rankings-ui.js + js/dynasty-rolling-ui.js (nur TTHQ,
//  applies keepers). Daten (je Liga):
//  - DYNASTY_PLAYERS [rank, name, team, pos, dob]   (data/rankings.js)
//    DYNASTY_META {date, label, next, lists:[[Name, Stand]]}: gemischt wird dreimal
//    pro Saison (leagues/tthq/scripts/dynasty-ranks.js)
//  - DYNASTY_ROLLING [{date, label, season, phase, ranks:{name:rank}}] Snapshots
//  - DYNASTY_LIVE    [{name, baseRank, liveRank, delta, games, expRank, seasonRank}]
//                    Saison-Form seit dem letzten Mischen (nur signifikante Bewegungen,
//                    s. leagues/tthq/scripts/build-dynasty-live.js); fließt im
//                    Trade Analyzer/Finder in den Wert ein (Schalter „Live-Form“)
//  - HASHTAG_RANKINGS [rank, name, team, pos] + MATT_RANKS {name: rank}
//  - OPENRAPM (sportweit, sync-openrapm.js): Impact-Spalte + Minuten-Pfeil
//    (28.10.2026). Nur Zusatzinfo, ändert keine Ränge — Begründung und
//    Backtest im Kopf von sports/nba/scripts/sync-openrapm.js.
//  Admin-Edit-Modus (PIN) ist bewusst NICHT übernommen — die Rangliste
//  wird weiter über data/rankings.js im Repo gepflegt.
// ============================================================

(function () {
  const N = () => MFHFB.nba;
  const MAX_SEL = 3;
  const defaults = { q: '', since: null, own: 'all', sel: [] };
  const getState = ctx => ({ ...defaults, ...ctx.store.getJSON('dynrank', {}) });

  function indexes(ctx) {
    const d = ctx.data, nba = N();
    const hash = new Map((d.HASHTAG_RANKINGS || []).map(p => [nba.key(p[1]), p[0]]));
    const matt = new Map(Object.entries(d.MATT_RANKS || {}).map(([n, r]) => [nba.key(n), r]));
    const live = new Map((d.DYNASTY_LIVE || []).map(x => [nba.key(x.name), x]));
    const rapm = new Map((d.OPENRAPM || []).map(x => [nba.key(x.n), x]));
    return { hash, matt, live, rapm, owner: nba.ownerIndex(d) };
  }


  // Snapshots auf die aktuellen Spielernamen abbilden (diakritik-unabhängig):
  // ältere Snapshots schreiben „Luka Doncic“, die aktuelle Liste „Luka Dončić“.
  function snapsOf(d) {
    if (d._kcSnaps) return d._kcSnaps;
    const nba = N(), cur = new Map((d.DYNASTY_PLAYERS || []).map(p => [nba.key(p[1]), p[1]]));
    d._kcSnaps = (d.DYNASTY_ROLLING || []).map(s => {
      const ranks = {};
      Object.entries(s.ranks || {}).forEach(([n, r]) => { const t = cur.get(nba.key(n)) || n; if (ranks[t] == null || r < ranks[t]) ranks[t] = r; });
      return { ...s, ranks };
    });
    return d._kcSnaps;
  }

  function changeBadge(snaps, since, name, rank) {
    if (snaps.length < 2) return '';
    const prev = snaps.find(s => s.date === since) || snaps[snaps.length - 2];
    const pr = prev.ranks[name];
    if (pr == null || pr === rank) return '';
    const dlt = pr - rank;
    return dlt > 0 ? ` <small class="up" title="Seit ${prev.label}: ${dlt} Plätze nach oben">▲${dlt}</small>` : ` <small class="down" title="Seit ${prev.label}: ${-dlt} Plätze nach unten">▼${-dlt}</small>`;
  }

  const liveTip = lv => `${lv.delta > 0 ? 'Besser' : 'Schlechter'} als ${lv.mixGames == null ? 'erwartet' : 'beim letzten Mischen'}: ${N().formText(lv)} → Live-Rang ${lv.liveRank}. Zählt im Trade Analyzer, wenn „Live-Form“ an ist.`;

  // OpenRAPM: laufende Saison ab 1.000 Possessions, sonst Vorsaison
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(1).replace('.', ',');
  function impactCell(d, r, e) {
    if (!r) return '<span class="muted">—</span>';
    const M = d.OPENRAPM_META || {}, useCur = r.c && r.c[3] >= (M.minPoss || 1000);
    const v = useCur ? r.c : r.l;
    if (!v) return '<span class="muted">—</span>';
    const yr = s => `${s - 1}/${String(s).slice(2)}`;
    const line = (x, s) => (x ? `${yr(s)}: gesamt ${sg(x[2])} (Off ${sg(x[0])}, Def ${sg(x[1])}) · ${Math.round(x[3]).toLocaleString('de-DE')} Poss.` : '');
    const tip = ['OpenRAPM: Punkte pro 100 Possessions gegenüber einem Durchschnittsspieler', line(r.c, M.cur), line(r.l, M.prev)].filter(Boolean).join('\n')
      + (r.f ? `\n${r.f > 0 ? '↑ Minuten-Tendenz: starke Offensiv-Wirkung für einen Spieler unter 24 MPG — bekommt erfahrungsgemäß eher mehr Minuten.' : '↓ Minuten-Tendenz: schwache Offensiv-Wirkung für einen Spieler unter 24 MPG — verliert erfahrungsgemäß eher Minuten.'} (${r.m} MPG)` : '');
    const arrow = r.f > 0 ? ' <span class="rapm-arrow up">↑</span>' : r.f < 0 ? ' <span class="rapm-arrow down">↓</span>' : '';
    return `<span class="rapm ${v[2] >= 1 ? 'up' : v[2] <= -1 ? 'down' : ''}" title="${e(tip)}" role="button" tabindex="0">${sg(v[2])}${useCur ? '' : '<small>*</small>'}</span>${arrow}<span class="rapm-d">Off ${sg(v[0])} · Def ${sg(v[1])}${r.f ? ` · ${r.m} MPG` : ''}</span>`;
  }

  function listRows(ctx, st) {
    const d = ctx.data, e = ctx.ui.esc, nba = N(), I = indexes(ctx);
    const snaps = snapsOf(d);
    const q = st.q.toLowerCase().trim();
    const list = (d.DYNASTY_PLAYERS || []).filter(p => {
      const o = I.owner(p[1]);
      if (st.own === 'free' && o) return false;
      if (st.own === 'owned' && !o) return false;
      return !q || [p[1], p[2], p[3], o && o.name].some(x => String(x || '').toLowerCase().includes(q));
    });
    if (!list.length) return `<tr><td colspan="10">${ctx.ui.empty('Keine Treffer', 'Suche oder Filter anpassen.', '🔎')}</td></tr>`;
    return list.map(p => {
      const k = nba.key(p[1]), o = I.owner(p[1]), lv = I.live.get(k);
      const age = nba.age(p[4]);
      return `<tr>
        <td class="num">${nba.rankBadge(p[0])}${changeBadge(snaps, st.since, p[1], p[0])}</td>
        <td class="strong nba-sticky">${e(p[1])}</td>
        <td><a class="nba-team-link" href="${ctx.href('nbateams', nba.canonTeam(p[2]))}">${e(p[2])}</a></td>
        <td class="muted">${e(p[3])}</td><td class="num">${age ?? '—'}</td>
        <td>${o ? `<a class="nba-tlink mp-tc" style="${nba.tcStyle(o)}" href="${ctx.href('teams', o.id)}"><span class="nba-tdot"></span>${e(o.name)}</a>` : '<span class="nba-tag fa">frei</span>'}</td>
        <td class="num">${lv ? `<span class="${lv.delta > 0 ? 'up' : 'down'}" title="${e(liveTip(lv))}">#${lv.liveRank} ${lv.delta > 0 ? '▲' : '▼'}${Math.abs(lv.delta)}</span>` : '<span class="muted">—</span>'}</td>
        <td class="num">${impactCell(d, I.rapm.get(k), e)}</td>
        <td class="num">${nba.rankBadge(I.matt.get(k) ?? null)}</td>
        <td class="num">${nba.rankBadge(I.hash.get(k) ?? null)}</td>
      </tr>`;
    }).join('');
  }

  function liveNote(d) {
    const M = d.DYNASTY_LIVE_META;
    if (!M) return '';
    if (M.mode !== 'season') return '<p class="muted small dyn-note">📈 Die Spalte „Live“ füllt sich ab Saisonstart: Wer nach mind. 8 Spielen deutlich besser oder schlechter spielt als erwartet, bekommt einen Live-Rang.</p>';
    const n = (d.DYNASTY_LIVE || []).length;
    return `<p class="muted small dyn-note">📈 Live-Rang: Form bis ${ctx_date(M.date)} ${M.since ? `gegen den Stand beim Mischen am ${ctx_date(M.since)}` : 'gegen die Erwartung vor der Saison'} · ${n} Spieler mit deutlicher Abweichung · zählt im Trade Analyzer/Finder („Live-Form“).</p>`;
  }
  const ctx_date = s => (s ? s.split('-').reverse().join('.') : '');

  function rapmNote(d) {
    const M = d.OPENRAPM_META;
    if (!M) return '';
    const yr = s => `${s - 1}/${String(s).slice(2)}`;
    return `<details class="note rapm-note"><summary>📊 <b>Impact</b> und <b>Minuten-Pfeil</b> – was ist das?</summary>
      <p><b>Impact</b> ist <a href="https://openrapm.com/" target="_blank" rel="noopener">OpenRAPM</a> von Nathan Walker: Wie viele Punkte pro 100 Ballbesitze ein Team mit dem Spieler auf dem Feld besser (+) oder schlechter (−) ist als mit einem Durchschnittsspieler – bereinigt um Mit- und Gegenspieler. Er misst echten Basketball-Wert, <i>nicht</i> Fantasy-Stats. Angezeigt wird die laufende Saison ${yr(M.cur)}, sobald ein Spieler 1.000 Ballbesitze hat, sonst ${yr(M.prev)} (mit *). Antippen zeigt Offense/Defense.</p>
      <p><b>↑ / ↓ Minuten-Pfeil</b> (nur Spieler unter 24 MPG): Bankspieler mit starker Offensiv-Wirkung bekommen erfahrungsgemäß im Folgejahr mehr Minuten, schwache weniger – im Schnitt etwa ±1 MPG, unabhängig davon, wie gut ihre Fantasy-Stats schon sind. Für den Fantasy-Wert selbst bringt RAPM dagegen kaum etwas, deshalb ändert die Spalte <b>keine</b> Ränge. Der Pfeil ist eine Tendenz, keine Garantie (Backtest 2004–2024: 36 % der ↑-Spieler legten 3+ MPG zu, sonst 28–32 %).</p>
      <p class="muted small dyn-note">OpenRAPM-Stand ${ctx_date(M.built)} · täglich aktualisiert · Daten MIT-lizenziert (github.com/bbstats/openrapm).</p>
    </details>`;
  }

  function rankingsView(ctx, st) {
    const d = ctx.data, e = ctx.ui.esc;
    const snaps = snapsOf(d);
    const sinceSel = snaps.length >= 2 ? `<select class="tr-select" data-since aria-label="Veränderung seit">${snaps.slice(0, -1).map((s, i) => { const def = i === snaps.length - 2; const on = st.since ? s.date === st.since : def; return `<option value="${s.date}"${on ? ' selected' : ''}>Δ seit ${e(s.label)}${def ? ' (letztes Update)' : ''}</option>`; }).join('')}</select>` : '';
    return `<div class="controls">
        <div class="seg" role="group">${[['all', 'Alle'], ['free', 'Frei'], ['owned', 'Gerostert']].map(([k, l]) => `<button type="button" class="seg-btn${st.own === k ? ' active' : ''}" data-own="${k}">${l}</button>`).join('')}</div>
        ${sinceSel}<input type="search" class="search" placeholder="Spieler, Team, Position, Fantasy-Team …" value="${e(st.q)}" data-q aria-label="Suchen"></div>
      ${liveNote(d)}
      ${rapmNote(d)}
      <div class="table-wrap"><table class="table compact"><thead><tr><th class="num">MFHFB</th><th class="nba-sticky">Spieler</th><th>NBA</th><th>Pos</th><th class="num">Alter</th><th>Fantasy-Team</th>
        <th class="num" title="Live-Rang: Form seit dem letzten Mischen der Rangliste (nur deutliche Abweichungen ab 8 Spielen; ändert die Rangliste nicht, zählt aber im Trade Analyzer)">Live</th><th class="num" title="OpenRAPM-Impact (Punkte pro 100 Possessions); ↑/↓ = Minuten-Tendenz für Spieler unter 24 MPG">Impact</th><th class="num">Matt</th><th class="num">#️⃣ Hashtag</th></tr></thead>
        <tbody data-body>${listRows(ctx, st)}</tbody></table></div>`;
  }

  function historyChart(snaps, sel, width) {
    const rows = sel.map(n => ({ id: n, name: n, ranks: snaps.map(s => s.ranks[n] ?? null), tips: snaps.map(s => (s.ranks[n] == null ? '' : `${n} · ${s.label}: #${s.ranks[n]}`)) }));
    return MFHFB.charts.bump({ cols: snaps.map(s => s.label), rows, sel, width, fit: true, label: 'Dynasty-Rangverlauf' });
  }

  function historyView(ctx, st) {
    const d = ctx.data, e = ctx.ui.esc, nba = N();
    const snaps = snapsOf(d);
    if (snaps.length < 2) return ctx.ui.empty('Noch kein Verlauf', 'Es gibt erst einen Snapshot der Dynasty-Rangliste.', '📉');
    const last = snaps[snaps.length - 1], first = snaps[0];
    const q = st.q.toLowerCase().trim();
    const names = Object.keys(last.ranks).sort((a, b) => last.ranks[a] - last.ranks[b]).filter(n => !q || n.toLowerCase().includes(q));
    const sel = st.sel.filter(n => last.ranks[n] != null || snaps.some(s => s.ranks[n] != null)).slice(0, MAX_SEL);
    const movers = Object.keys(last.ranks).map(n => ({ n, d: first.ranks[n] != null ? first.ranks[n] - last.ranks[n] : null })).filter(x => x.d != null && last.ranks[x.n] <= 150);
    const up = movers.slice().sort((a, b) => b.d - a.d).slice(0, 5), down = movers.slice().sort((a, b) => a.d - b.d).slice(0, 5);
    const mv = (x, cls) => `<li><button type="button" class="linklike" data-pickname="${e(x.n)}">${e(x.n)}</button> <span class="${cls}">${x.d > 0 ? '▲' : '▼'}${Math.abs(x.d)}</span> <small class="muted">→ #${last.ranks[x.n]}</small></li>`;
    return `<div class="dyn-movers"><div class="card"><h3>🚀 Aufsteiger seit ${e(first.label)}</h3><ol>${up.map(x => mv(x, 'up')).join('')}</ol></div>
        <div class="card"><h3>📉 Absteiger seit ${e(first.label)}</h3><ol>${down.map(x => mv(x, 'down')).join('')}</ol></div></div>
      ${sel.length ? `<div class="card bump-card"><div class="bump-names">${MFHFB.charts.chips(sel)}</div><div class="bump-wrap" data-bump>${historyChart(snaps, sel, 900)}</div><div class="bump-tip" hidden></div></div>` : '<p class="muted small dyn-note">Bis zu 3 Spieler in der Tabelle antippen, um ihren Verlauf zu sehen.</p>'}
      <div class="controls"><input type="search" class="search" placeholder="Spieler …" value="${e(st.q)}" data-q aria-label="Suchen">${sel.length ? '<button type="button" class="seg-btn mp-btn" data-clear>✕ Auswahl leeren</button>' : ''}</div>
      <div class="table-wrap"><table class="table compact nba-rr"><thead><tr><th class="nba-sticky">Spieler</th>${snaps.map(s => `<th class="num" title="Stand ${ctx_date(s.date)}">${e(s.label)}</th>`).join('')}<th class="num">Δ gesamt</th></tr></thead>
        <tbody>${names.slice(0, 300).map(n => { const k = sel.indexOf(n); const d0 = first.ranks[n], d1 = last.ranks[n]; const dd = d0 != null && d1 != null ? d0 - d1 : null; return `<tr class="clickable${k > -1 ? ' row-' + MFHFB.charts.SEL[k] : ''}" data-pickname="${e(n)}">
          <td class="nba-sticky strong">${k > -1 ? `<span class="dna-chip ${MFHFB.charts.SEL[k]}"><i></i></span>` : ''}${e(n)}</td>
          ${snaps.map(s => `<td class="num">${nba.rankBadge(s.ranks[n] ?? null)}</td>`).join('')}
          <td class="num ${dd > 0 ? 'up' : dd < 0 ? 'down' : 'muted'}">${dd == null ? '—' : dd === 0 ? '±0' : (dd > 0 ? '▲' : '▼') + Math.abs(dd)}</td></tr>`; }).join('')}</tbody></table></div>`;
  }

  function hashtagView(ctx, st) {
    const d = ctx.data, e = ctx.ui.esc, nba = N(), owner = nba.ownerIndex(d);
    const q = st.q.toLowerCase().trim();
    const list = (d.HASHTAG_RANKINGS || []).filter(p => !q || [p[1], p[2], p[3]].some(x => String(x).toLowerCase().includes(q)));
    return `<div class="controls"><input type="search" class="search" placeholder="Spieler, Team, Position …" value="${e(st.q)}" data-q aria-label="Suchen"></div>
      <p class="muted small dyn-note">Hashtag Basketball Dynasty Rankings (9-Cat)${(d.HASHTAG_META || {}).date ? ` · Stand ${ctx_date(d.HASHTAG_META.date)}` : ''} · mit Platzhaltern für künftige Picks</p>
      <div class="table-wrap"><table class="table compact"><thead><tr><th class="num">#</th><th>Spieler</th><th>Team</th><th>Pos</th><th>Fantasy-Team</th></tr></thead><tbody>
      ${list.map(p => { const o = owner(p[1]); return `<tr><td class="num">${nba.rankBadge(p[0])}</td><td class="strong">${e(p[1])}</td><td>${e(p[2])}</td><td class="muted">${e(p[3])}</td><td>${o ? `<a class="nba-tlink mp-tc" style="${nba.tcStyle(o)}" href="${ctx.href('teams', o.id)}"><span class="nba-tdot"></span>${e(o.name)}</a>` : '<span class="nba-tag fa">frei</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>`;
  }

  // Matt-Lawson-Rangliste (MATT_RANKS {name: rank}); Team/Pos/Alter aus DYNASTY_PLAYERS
  // (jeder Matt-Spieler steht seit dem Mischen auch dort).
  function mattView(ctx, st) {
    const d = ctx.data, e = ctx.ui.esc, nba = N(), I = indexes(ctx);
    const dp = new Map((d.DYNASTY_PLAYERS || []).map(p => [nba.key(p[1]), p]));
    const q = st.q.toLowerCase().trim();
    const list = Object.entries(d.MATT_RANKS || {}).sort((a, b) => a[1] - b[1]).map(([n, r]) => ({ n, r, p: dp.get(nba.key(n)) }))
      .filter(x => !q || [x.n, x.p && x.p[2], x.p && x.p[3]].some(v => String(v || '').toLowerCase().includes(q)));
    if (!list.length) return ctx.ui.empty('Keine Matt-Rangliste', 'MATT_RANKS fehlt oder kein Treffer.', '📋');
    const diff = (a, b) => (a == null || b == null || a === b ? '' : ` <small class="${b < a ? 'up' : 'down'}">${b < a ? '▲' : '▼'}${Math.abs(a - b)}</small>`);
    return `<div class="controls"><input type="search" class="search" placeholder="Spieler, Team, Position …" value="${e(st.q)}" data-q aria-label="Suchen"></div>
      <p class="muted small dyn-note">Matt Lawson Dynasty Rankings (9-Cat, Tab „Categories“)${(d.MATT_META || {}).date ? ` · Stand ${ctx_date(d.MATT_META.date)}` : ''} · ${list.length} Spieler · ▲/▼ = MFHFB sieht den Spieler höher/tiefer als Matt</p>
      <div class="table-wrap"><table class="table compact"><thead><tr><th class="num">Matt</th><th>Spieler</th><th>NBA</th><th>Pos</th><th class="num">Alter</th><th>Fantasy-Team</th><th class="num">MFHFB</th><th class="num">#️⃣ Hashtag</th></tr></thead><tbody>
      ${list.map(x => { const o = I.owner(x.n), p = x.p, k = nba.key(x.n); return `<tr><td class="num">${nba.rankBadge(x.r)}</td><td class="strong">${e(x.n)}</td>
        <td>${p ? `<a class="nba-team-link" href="${ctx.href('nbateams', nba.canonTeam(p[2]))}">${e(p[2])}</a>` : '—'}</td><td class="muted">${p ? e(p[3]) : ''}</td><td class="num">${p ? nba.age(p[4]) ?? '—' : '—'}</td>
        <td>${o ? `<a class="nba-tlink mp-tc" style="${nba.tcStyle(o)}" href="${ctx.href('teams', o.id)}"><span class="nba-tdot"></span>${e(o.name)}</a>` : '<span class="nba-tag fa">frei</span>'}</td>
        <td class="num">${nba.rankBadge(p ? p[0] : null)}${diff(x.r, p ? p[0] : null)}</td><td class="num">${nba.rankBadge(I.hash.get(k) ?? null)}</td></tr>`; }).join('')}
      </tbody></table></div>`;
  }

  // „gemischt am 29.10., wieder am 18.01.“ + woraus und warum so selten (Tooltip)
  const dm = (s, ref = s) => (s.slice(0, 4) === ref.slice(0, 4) ? ctx_date(s).slice(0, 6) : ctx_date(s)); // Jahr nur, wenn es nicht das des Mischens ist
  function mixLine(d, snaps) {
    const e = MFHFB.ui.esc, M = d.DYNASTY_META;
    if (!M) return snaps.length ? 'letztes Update ' + e(snaps[snaps.length - 1].label) : '';
    return `gemischt am ${dm(M.date)}${M.next ? `, wieder am ${dm(M.next)}` : ''}<span class="explain"> · Durchschnitt aus ${M.lists.map(l => `${e(l[0])} (${dm(l[1], M.date)})`).join(', ').replace(/, ([^,]*)$/, ' und $1')}. Neu gemischt wird dreimal pro Saison: zu Beginn, zur Mitte und am Ende der Regular Season. Ältere Listen rücken vorher mit der Form seit ihrem Stand auf denselben Tag. Was zwischen zwei Terminen passiert, zeigt die Spalte „Live“. NBA-Teams sind immer aktuell.</span>`;
  }

  function render(ctx) {
    const { data, ui, params } = ctx, nba = N();
    nba.init(data);
    if (!data.DYNASTY_PLAYERS) return ui.empty('Keine Dynasty-Rangliste', 'DYNASTY_PLAYERS fehlt für diese Liga.', '🏆');
    const view = ['verlauf', 'hashtag', 'matt'].includes(params[0]) ? params[0] : 'liste';
    const st = getState(ctx);
    const tabs = `<div class="seg" role="tablist">${[['liste', '🏆 MFHFB-Rangliste'], ['verlauf', '📉 Verlauf'], ['matt', '📋 Matt'], ['hashtag', '#️⃣ Hashtag']].map(([k, l]) => `<a class="seg-btn${view === k ? ' active' : ''}" href="${ctx.href('dynrank', ...(k === 'liste' ? [] : [k]))}">${l}</a>`).join('')}</div>`;
    const snaps = snapsOf(data);
    return `<div class="page-head"><h1 class="page-title display">🏆 Dynasty Rankings</h1>
        <div class="page-sub">${data.DYNASTY_PLAYERS.length} Spieler · ${mixLine(data, snaps)}</div></div>
      <div class="controls">${tabs}</div>
      ${view === 'verlauf' ? historyView(ctx, st) : view === 'hashtag' ? hashtagView(ctx, st) : view === 'matt' ? mattView(ctx, st) : rankingsView(ctx, st)}`;
  }

  function mount(root, ctx) {
    const view = ['verlauf', 'hashtag', 'matt'].includes(ctx.params[0]) ? ctx.params[0] : 'liste';
    const save = (patch, full = true) => { ctx.store.setJSON('dynrank', { ...getState(ctx), ...patch }); if (full) ctx.refresh(); };
    root.querySelectorAll('[data-own]').forEach(b => b.addEventListener('click', () => save({ own: b.dataset.own })));
    // Impact antippen → Offense/Defense einblenden (Tooltip geht am Handy nicht)
    root.addEventListener('click', ev => { const c = ev.target.closest('.rapm'); if (c) c.parentElement.classList.toggle('rapm-open'); });
    const since = root.querySelector('[data-since]');
    if (since) since.addEventListener('change', () => save({ since: since.value }));
    const q = root.querySelector('[data-q]');
    if (q) q.addEventListener('input', () => {
      save({ q: q.value }, false);
      if (view === 'liste') root.querySelector('[data-body]').innerHTML = listRows(ctx, getState(ctx));
    });
    if (q && view !== 'liste') q.addEventListener('change', () => ctx.refresh());
    root.querySelectorAll('[data-pickname]').forEach(el => el.addEventListener('click', () => {
      const st = getState(ctx), n = el.dataset.pickname;
      let sel = st.sel.filter(x => x !== n);
      if (sel.length === st.sel.length) sel = [...st.sel, n].slice(-MAX_SEL);
      save({ sel });
    }));
    const clr = root.querySelector('[data-clear]');
    if (clr) clr.addEventListener('click', () => save({ sel: [] }));
    const wrap = root.querySelector('[data-bump]');
    if (wrap) {
      const snaps = snapsOf(ctx.data), sel = getState(ctx).sel.slice(0, MAX_SEL);
      MFHFB.charts.responsive(wrap, w => historyChart(snaps, sel, w));
      MFHFB.charts.bumpInteract(wrap, root.querySelector('.bump-tip'), id => save({ sel: getState(ctx).sel.filter(x => x !== id) }));
    }
  }

  MFHFB.pages.register({
    id: 'dynrank', section: 'dynasty', label: 'Dynasty Rankings', icon: '🏆', applies: { sport: ['nba'], keepers: [true] },
    data: ['teams', '?rosters-live', '?sport:aliases', 'rankings', '?hashtag', '?dynasty-rolling', '?dynasty-live', '?sport:openrapm'],
    title: () => 'Dynasty Rankings', render, mount,
  });
})();
