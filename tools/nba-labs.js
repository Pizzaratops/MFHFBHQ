// ============================================================
//  Tools (NBA, Dynasty/Keeper): Labs & Scouting
// ============================================================
//  #/<liga>/lottery            2026 Draft Lottery (Pre-Lottery Odds)
//  #/<liga>/powerscore[/<id>]  Fantasy Bootleg Power Score
//
//  Port aus Taco-Tuesday-HQ:
//   - Scouting-Berichte zum Jahrgang 2026 (DRAFT_2026) als Archiv, angezeigt vom
//     Rookie Big Board (tools/nba-bigboard.js, seit 29.12.2026 die einzige Big-Board-Seite).
//   - js/analytics.js LOTTERY_DATA + renderLottery/openLotteryModal
//     (Daten 1:1 per Script aus der alten Datei übernommen).
//   - js/fantasy-power-score.js (war in TTHQ verwaist: keine Seite, kein
//     Menüeintrag) — Daten: FANTASY_POWER_SCORE (fantasy-power-score).
//  Draft Duel und Live-Projections-Labs sind bewusst nicht portiert.
// ============================================================

(function () {
  const N = () => MFHFB.nba;
  const A = { sport: ['nba'], keepers: [true] };

  // ---------- gemeinsam ----------
  const TIER_ORDER_FALLBACK = ['Tier 1', 'Tier 1.5', 'Tier 2', 'Tier 3', 'Tier 4', 'Tier 5', 'Tier 6', 'Mystery'];
  // Tier-Farbe (TIER_STYLE_DARK/LIGHT aus data/draft2026.js) als --tc/--tcl (→ .mp-tc)
  function tierStyle(data, tier) {
    const d = (data.TIER_STYLE_DARK || {}), l = (data.TIER_STYLE_LIGHT || {});
    const sd = d[tier] || d['Tier 6'], sl = l[tier] || l['Tier 6'];
    return sd && sl ? `--tc:${sd.dot};--tcl:${sl.dot}` : '';
  }
  const posPill = (e, pos) => { const p = String(pos || '').split('/')[0].trim(); return `<span class="pos nba-pos pos-${e(p || 'x')}">${e(pos || '?')}</span>`; };

  // Scout-Modal (openScoutModal / openScoutModal27 / bbShowScout)
  function scoutModal(ctx, p, o) {
    const e = ctx.ui.esc;
    const hasStats = p.stats && p.stats !== '—';
    const html = `<div class="dna-modal-box lab-scout mp-tc" style="${tierStyle(ctx.data, p.tier)}">
      <div class="dna-modal-head"><div>
          <div class="lab-kicker">${e(o.head)}</div>
          <h2 class="lab-sname display">${e(p.name)}</h2>
          <div class="lab-pmeta">${posPill(e, p.pos)}${p.school ? `<span class="lab-chip">${e(p.school)}</span>` : ''}${p.tier ? `<span class="lab-chip lab-tchip">${e(p.tier)}</span>` : ''}${o.extra || ''}</div>
        </div><button type="button" class="dna-modal-x" data-close aria-label="Schließen">✕</button></div>
      ${p.measurements ? `<div class="lab-meas">📐 ${e(p.measurements)}</div>` : ''}
      ${hasStats ? `<div class="lab-box"><div class="lab-boxlbl">📊 ${e(o.statsLabel)}</div><div class="lab-boxtxt">${e(p.stats)}</div></div>` : ''}
      ${p.fantasy ? `<div class="lab-box lab-fbox"><div class="lab-boxlbl">🏆 Fantasy 9cat Profil</div><div class="lab-boxtxt">${e(p.fantasy)}</div></div>` : ''}
      <div class="lab-boxlbl">🔍 ${e(o.scoutLabel)}</div>
      <div class="lab-scouttxt">${e(p.scouting || 'Kein Scouting Report verfügbar.')}</div>
      ${p.link ? `<a class="lab-extlink" href="${e(p.link)}" target="_blank" rel="noopener">🎬 Volle Scouting-Reports &amp; Tape auf Grinding Tape →</a>` : ''}
    </div>`;
    MFHFB.ui.modal('labScoutModal', html);
  }

  // ============================================================
  //  Archiv: Jahrgang 2026 mit den Scouting-Berichten von damals
  //  (Seite: tools/nba-bigboard.js, #/<liga>/bigboard/2026)
  // ============================================================
  function prospectExtras(ctx) {
    const nba = N(), d = ctx.data;
    return { owner: nba.ownerIndex(d), pd: new Map(((d.NBA_DRAFT || {})[2026] || []).map(p => [nba.key(p.name), p])) }; // tatsächliches Ergebnis (sync-nba-draft.js)
  }

  function draftedTag(e, x) {
    if (!x) return '';
    return x.pick ? `<span class="lab-chip lab-drafted" title="NBA Draft 2026">#${e(x.pick)} ${e(x.team || '')}</span>` : '<span class="lab-chip muted">Undrafted</span>';
  }

  function prospectCard(ctx, p, idx, X) {
    const e = ctx.ui.esc, nba = N();
    const fp = p.fantasy ? p.fantasy.split(' · ')[0] : '';
    const o = X.owner(p.name);
    const own = o ? `<a class="nba-tlink mp-tc" style="${nba.tcStyle(o)}" href="${ctx.href('teams', o.id)}"><span class="nba-tdot"></span>${e(o.name)}</a>` : '';
    const num = `<span class="lab-pnum">${e(p.pick)}</span>`;
    return `<article class="card lab-pcard mp-tc" style="${tierStyle(ctx.data, p.tier)}">
      <button type="button" class="lab-pmain" data-scout="${idx}" aria-label="${e(p.name)}: Scouting Report öffnen">
        ${num}
        <span class="lab-pinfo">
          <span class="lab-pname">${e(p.name)}</span>
          <span class="lab-pmeta">${posPill(e, p.pos)}${p.school ? `<span class="lab-pschool">${e(p.school)}</span>` : ''}${draftedTag(e, X.pd.get(nba.key(p.name)))}</span>
          ${p.stats && p.stats !== '—' ? `<span class="lab-pline muted">${e(p.stats)}</span>` : ''}
          ${fp ? `<span class="lab-pline lab-pfp">${e(fp)}</span>` : ''}
        </span>
        <span class="lab-popen" aria-hidden="true">🔍</span>
      </button>
      ${own ? `<div class="lab-pown">Fantasy: ${own}</div>` : ''}
      ${p.scouting || p.fantasy ? `<details class="lab-intel"><summary>🔍 Scout Intel</summary><div class="lab-intel-body">
        ${p.fantasy ? `<div class="lab-box lab-fbox"><div class="lab-boxlbl">🏆 Fantasy 9cat</div><div class="lab-boxtxt">${e(p.fantasy)}</div></div>` : ''}
        ${p.scouting ? `<div class="lab-boxlbl">Scouting Report</div><div class="lab-intel-txt">${e(p.scouting)}</div>` : ''}
        ${p.link ? `<a class="lab-extlink" href="${e(p.link)}" target="_blank" rel="noopener">🎬 Volle Scouting-Reports &amp; Tape auf Grinding Tape →</a>` : ''}
      </div></details>` : ''}
    </article>`;
  }

  // ohne Suche nach TIER_ORDER gruppiert, mit Suche flach
  function prospectGrid(ctx, q, X) {
    const e = ctx.ui.esc;
    const all = ctx.data.DRAFT_2026 || [];
    const hit = N().search(q);
    const data = all.filter(p => hit(p.name, p.pos, p.school));
    if (!data.length) return ctx.ui.empty('Keine Prospects gefunden', 'Suche anpassen (Name, Position, School).', '🔎');
    const card = p => prospectCard(ctx, p, all.indexOf(p), X);
    if (String(q || '').trim()) return `<div class="lab-pgrid">${data.map(card).join('')}</div>`;
    const order = ctx.data.TIER_ORDER || TIER_ORDER_FALLBACK;
    return order.map(tier => {
      const picks = data.filter(p => p.tier === tier);
      if (!picks.length) return '';
      return `<h2 class="lab-tier mp-tc" style="${tierStyle(ctx.data, tier)}"><i></i>${e(tier)} <small>${picks.length}</small></h2><div class="lab-pgrid">${picks.map(card).join('')}</div>`;
    }).join('');
  }

  const archive2026 = {
    count: ctx => (ctx.data.DRAFT_2026 || []).length,
    html: (ctx, q) => prospectGrid(ctx, q, prospectExtras(ctx)),
    open(ctx, idx) {
      const p = (ctx.data.DRAFT_2026 || [])[idx];
      if (!p) return;
      const x = prospectExtras(ctx).pd.get(N().key(p.name));
      scoutModal(ctx, p, { head: `Pick #${p.pick} · ${p.tier}`, statsLabel: 'Statistiken (Per-36 / Col.)', scoutLabel: 'Scouting Report', extra: draftedTag(ctx.ui.esc, x) });
    },
  };
  MFHFB.nbaDraftArchive = archive2026;

  // ============================================================
  //  Lottery 2026 (analytics.js)
  // ============================================================
  // Daten 1:1 aus Taco-Tuesday-HQ js/analytics.js (per Script übernommen)
  const LOTTERY_DATA = [
    { tt: 1,  nba: 'Washington Wizards',  ttTeam: 'Fighting Illini via Double Dribble Trouble', nonPlayoff: true,
      odds: [14, 13.4, 12.7, 12, 47.9, null, null, null, null, null, null], avg: 3.7 },
    { tt: 2,  nba: 'Indiana Pacers',       ttTeam: 'Vancouver Curry-Wurst',                      nonPlayoff: true,
      odds: [14, 13.4, 12.7, 12, 27.8, 20.1, null, null, null, null, null], avg: 3.9 },
    { tt: 3,  nba: 'Brooklyn Nets',        ttTeam: 'Fighting Illini via S-Town Grizzlies',       nonPlayoff: true,
      odds: [14, 13.4, 12.7, 12, 14.8, 26, 7, null, null, null, null], avg: 4.1 },
    { tt: 4,  nba: 'Utah Jazz',            ttTeam: 'Fighting Illini via Cooking Show',           nonPlayoff: true,
      odds: [11.5, 11.4, 11.2, 11, 7.5, 27.1, 17.9, 2.4, null, null, null], avg: 4.6 },
    { tt: 5,  nba: 'Sacramento Kings',     ttTeam: 'Kawhi So Serious',                           nonPlayoff: false,
      odds: [11.5, 11.4, 11.2, 11, 2, 18.2, 25.5, 8.5, 0.6, null, null], avg: 4.8 },
    { tt: 6,  nba: 'Memphis Grizzlies',    ttTeam: 'Fighting Illini via Always Money In The Bananastand', nonPlayoff: false,
      odds: [9, 9.2, 9.4, 9.6, null, 8.6, 29.7, 20.6, 3.7, 0.2, null], avg: 5.5 },
    { tt: 7,  nba: 'New Orleans Pelicans', ttTeam: 'Anadolu Ballers',                            nonPlayoff: false,
      odds: [6.8, 7.1, 7.5, 7.9, null, null, 19.8, 35.6, 13.8, 1.4, 0.1], avg: 6.4 },
    { tt: 8,  nba: 'Dallas Mavericks',     ttTeam: 'Fighting Illini via 3-Point Mafia',          nonPlayoff: false,
      odds: [6.7, 7, 7.4, 7.8, null, null, null, 32.9, 31.1, 6.6, 0.4], avg: 6.9 },
    { tt: 9,  nba: 'Chicago Bulls',        ttTeam: 'Fighting Illini via Leaveland Cavaliers',    nonPlayoff: false,
      odds: [4.5, 4.8, 5.2, 5.7, null, null, null, null, 50.8, 25.9, 3], avg: 8 },
    { tt: 10, nba: 'Milwaukee Bucks',      ttTeam: 'Fighting Illini via Neukölln Hustlers',      nonPlayoff: false,
      odds: [3, 3.3, 3.6, 4, null, null, null, null, null, 65.9, 19], avg: 9.2 },
    { tt: 11, nba: 'GSW',                  ttTeam: 'Seagulls',                                   nonPlayoff: false,
      odds: [2, 2.2, 2.4, 2.8, null, null, null, null, null, null, 77.6], avg: 10.3 },
    { tt: 12, nba: '—',                    ttTeam: 'Fighting Illini',                            champion: true,
      odds: [null, null, null, null, null, null, null, null, null, null, null], avg: 12 },
  ];

  // lotteryHeatColor / lotteryHeatColorLight → Stufen, Farben in CSS (.lab-h0…h5)
  function heatClass(val) {
    if (val === null) return 'lab-hn';
    if (val >= 40) return 'lab-h5';
    if (val >= 20) return 'lab-h4';
    if (val >= 10) return 'lab-h3';
    if (val >= 5) return 'lab-h2';
    if (val >= 1) return 'lab-h1';
    return 'lab-h0';
  }

  function lotteryPage(ctx) {
    const { ui, href } = ctx, e = ui.esc;
    const cols = LOTTERY_DATA[0].odds.map((_, i) => i + 1);
    const rows = LOTTERY_DATA.map((row, ri) => {
      const tag = row.champion ? '<span class="lab-ltag champ">🏆 Champ</span>' : row.nonPlayoff ? '<span class="lab-ltag np">Non-PO</span>' : '';
      const cells = row.odds.map(val => `<td class="lab-lcell ${heatClass(val)}">${val === null ? '' : val < 1 ? '>0' : val.toLocaleString('de-DE')}</td>`).join('');
      return `<tr${row.champion ? '' : ` class="clickable" data-lrow="${ri}" tabindex="0"`}>
        <td class="lab-lsticky lab-lnbacol"><span class="lab-lnba">${e(row.nba)}</span></td>
        <td class="lab-ltt"><small class="lab-lnba-sm">${e(row.nba)}</small>${e(row.ttTeam)}${tag}</td>
        ${cells}
        <td class="num lab-lavg${row.champion ? ' muted' : ''}">${row.champion ? '#12' : e(row.avg)}</td></tr>`;
    }).join('');
    return `
      <div class="page-head"><h1 class="page-title display">🎲 2026 Draft Lottery</h1>
        <div class="page-sub">Pre-Lottery Odds · NBA Lottery: <strong>10. Mai 2026</strong> · Archiv — die tatsächliche Reihenfolge steht in der <a href="${href('picks')}">Pick-Übersicht</a>.</div></div>
      <div class="lab-lrules">
        <div><span aria-hidden="true">🏆</span><div><b>Champion = Pick #12</b><small>Fighting Illini (Vorjahressieger) bekommen automatisch den letzten Pick</small></div></div>
        <div><span aria-hidden="true">🚫</span><div><b>Non-Playoff → max. Pick #6</b><small>Vancouver, Double Dribble, S-Town &amp; Cooking Show können nicht später als #6 landen</small></div></div>
        <div><span aria-hidden="true">🔗</span><div><b>NBA → TT Mapping</b><small>Jedem TT-Team ist ein NBA-Team zugeordnet — dessen Lottery-Ergebnis wird zum TT-Pick</small></div></div>
      </div>
      <div class="lab-llegend"><span class="lab-h5">hohe Chance</span><span class="lab-h3">mittel</span><span class="lab-h1">niedrig</span><span class="muted">Werte in %</span></div>
      <div class="table-wrap"><table class="table compact lab-ltable"><thead><tr><th class="lab-lsticky lab-lnbacol">NBA-Team</th><th class="lab-ltt">TT-Team</th>${cols.map(c => `<th class="num">#${c}</th>`).join('')}<th class="num">Ø Pick</th></tr></thead>
        <tbody>${rows}</tbody></table></div>
      <p class="muted lab-foot explain">Zeile antippen für die detaillierte Odds-Ansicht.</p>`;
  }

  function lotteryModal(ctx, idx) {
    const row = LOTTERY_DATA[idx], e = ctx.ui.esc;
    if (!row || row.champion) return;
    const maxVal = Math.max(...row.odds.filter(v => v !== null));
    const bars = row.odds.map((val, i) => {
      if (val === null) return '';
      const pct = Math.round((val / maxVal) * 100);
      const cls = val >= 20 ? 'hi' : val >= 10 ? 'mid' : 'lo';
      const display = val < 1 ? '>0,0%' : val.toLocaleString('de-DE') + '%';
      return `<div class="lab-lbar"><span>#${i + 1}</span><div><i class="${cls}" style="width:${pct}%"></i></div><b>${display}</b></div>`;
    }).join('');
    MFHFB.ui.modal('labLotteryModal', `<div class="dna-modal-box lab-scout lab-lmodal">
      <div class="dna-modal-head"><div><div class="lab-kicker">${e(row.nba)}</div><h2 class="lab-sname display">${e(row.ttTeam)}</h2>
        ${row.nonPlayoff ? '<span class="lab-ltag np">Non-Playoff · max. #6</span>' : ''}<div class="muted lab-lavgline">Ø Pick: <strong>${e(row.avg)}</strong></div></div>
        <button type="button" class="dna-modal-x" data-close aria-label="Schließen">✕</button></div>
      <div class="lab-lbars">${bars}</div></div>`);
  }

  function lotteryMount(root, ctx) {
    root.querySelectorAll('[data-lrow]').forEach(tr => {
      tr.addEventListener('click', () => lotteryModal(ctx, Number(tr.dataset.lrow)));
      tr.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); lotteryModal(ctx, Number(tr.dataset.lrow)); } });
    });
  }

  // ============================================================
  //  Fantasy Bootleg Power Score (fantasy-power-score.js)
  // ============================================================
  const SHORT = { pts: 'PTS', reb: 'REB', ast: 'AST', stl: 'STL', blk: 'BLK', tpm: '3PM', fgPct: 'FG%', ftPct: 'FT%', to: 'TO' };
  const fpsFlip = (rank, n) => (rank == null ? null : (n + 1) - rank);
  // _fpsTeamRadarValues: (N+1)-Rang / N → Rang 1 außen
  const fpsVals = (t, n, cats) => (!t || !t.rank ? cats.map(() => 0) : cats.map(c => { const f = fpsFlip(t.rank[c.key], n); return f == null ? 0 : f / n; }));
  const fpsFmt = (key, v) => (v == null ? '–' : key === 'fgPct' || key === 'ftPct' ? v.toFixed(1) + '%' : v);
  const fpsOrd = n => (n == null ? '–' : `${n}.`);
  const fpsAvg = (t, n, cats) => (t.rank ? cats.reduce((s, c) => s + (t.rank[c.key] || n), 0) / cats.length : n);

  function fpsRadar(t, n, cats, size) {
    return MFHFB.charts.radar({
      axes: cats.map(c => ({ label: SHORT[c.key] || c.label })),
      series: [{ name: t.name, vals: fpsVals(t, n, cats), tips: cats.map(c => `${t.name} · ${c.label}: ${fpsFmt(c.key, t.values ? t.values[c.key] : null)} (${fpsOrd(t.rank ? t.rank[c.key] : null)})`) }],
      size, label: `Power Score ${t.name}`,
    });
  }

  function powerScorePage(ctx) {
    const { data, ui, href, league } = ctx, e = ui.esc, nba = N();
    const F = data.FANTASY_POWER_SCORE;
    const teams = (F && F.teams) || [], cats = (F && F.categories) || [];
    const head = `<div class="page-head"><h1 class="page-title display">🕸️ Fantasy Power Score</h1>
      <div class="page-sub"><span class="explain">9-Cat-Spinnennetz je Fantasy-Team · Rang 1 = außen</span>${F && F.generatedAt ? ` · Stand ${new Date(F.generatedAt).toLocaleDateString('de-DE')}` : ''}</div></div>`;
    if (!teams.length || !cats.length) return head + ui.empty('Noch keine Daten', 'fantasy-power-score.js ist leer — scripts/build-fantasy-power-score.js einmal laufen lassen.', '🕸️');
    const n = teams.length;
    const byId = {}; nba.leagueTeams(data, true).forEach(t => { byId[t.id] = t; });
    const style = t => nba.tcStyle(byId[t.id] || null);

    const id = ctx.params[0];
    if (id != null) {
      const t = teams.find(x => String(x.id) === String(id));
      if (!t) return head + ui.empty('Team nicht gefunden', 'Zurück zur Übersicht.', '🕸️');
      const boxes = t.values ? cats.map(c => `<div class="lab-fps-box"><span class="lab-fps-lbl">${e(c.label)}${c.lowerIsBetter ? ' <small>(weniger = besser)</small>' : ''}</span>
          <b>${e(fpsFmt(c.key, t.values[c.key]))}</b><small>${fpsOrd(t.rank[c.key])} in ${e(league.short)}</small></div>`).join('')
        : ui.empty('Keine Daten', 'Zu wenige gematchte Spieler.', '🕸️');
      return `<a class="back" href="${href('powerscore')}">← Alle Teams</a>
        <div class="nba-thead" style="${style(t)}"><span class="nba-avatar big">${e(nba.initials(t.name))}</span>
          <div><h1 class="page-title display">${e(t.name)}</h1><div class="page-sub">${e(t.owner || '')} · ${e(t.includedCount)} Spieler im Kader berücksichtigt · Ø-Rang ${fpsAvg(t, n, cats).toFixed(1)}</div></div></div>
        <div class="chip-row" aria-label="Team wechseln">${teams.slice().sort((a, b) => a.name.localeCompare(b.name)).map(x => `<a class="chip-link${x.id === t.id ? ' active' : ''}" href="${href('powerscore', x.id)}" title="${e(x.name)}" style="${style(x)}"><span class="nba-chipav">${e(nba.initials(x.name))}</span></a>`).join('')}</div>
        <div class="card lab-fps-detail mp-tc" style="${style(t)}"><div class="lab-fps-radar">${fpsRadar(t, n, cats, 300)}</div><div class="lab-fps-grid">${boxes}</div></div>
        ${t.skippedCount ? `<div class="note explain">${e(t.skippedCount)} Spieler ohne Projection und ohne Zahlen aus der letzten Saison ausgeschlossen: ${e((t.skippedPlayers || []).join(', '))}</div>` : ''}
        ${F.sourceSeason ? `<p class="muted lab-foot explain">Quelle: ${e(F.sourceSeason)}</p>` : ''}`;
    }

    const sort = ctx.store.get('fpssort') === 'avg' ? 'avg' : 'name';
    const list = teams.slice().sort(sort === 'avg' ? (a, b) => fpsAvg(a, n, cats) - fpsAvg(b, n, cats) || a.name.localeCompare(b.name) : (a, b) => a.name.localeCompare(b.name));
    return `${head}
      <div class="controls"><div class="seg" role="group" aria-label="Sortierung">${[['name', 'Nach Name'], ['avg', 'Nach Ø-Rang']].map(([k, l]) => `<button type="button" class="seg-btn${sort === k ? ' active' : ''}" data-fpssort="${k}" aria-pressed="${sort === k}">${l}</button>`).join('')}</div></div>
      <div class="page-sub lab-fps-note explain">Basis: ${e(F.sourceSeason || 'aktueller Kader × Live Projections')} (Summe je Kategorie, FG%/FT% nach Würfen gewichtet) · Ø = mittlerer Kategorie-Rang (1 = bester) · Team antippen für Details</div>
      <div class="nba-an-grid">${list.map(t => `<a class="card nba-an-card mp-tc lab-fps-card" style="${style(t)}" href="${href('powerscore', t.id)}">
        <div class="nba-an-head"><span><strong>${e(t.name)}</strong><small>${e(t.owner || '')}</small></span><span class="nba-an-avgv">Ø${fpsAvg(t, n, cats).toFixed(1)}</span></div>
        ${fpsRadar(t, n, cats, 240)}</a>`).join('')}</div>`;
  }

  function powerScoreMount(root, ctx) {
    root.querySelectorAll('[data-fpssort]').forEach(b => b.addEventListener('click', () => { ctx.store.set('fpssort', b.dataset.fpssort); ctx.refresh(); }));
  }

  // ============================================================
  //  Registrierung
  // ============================================================
  MFHFB.pages.register({
    id: 'lottery', section: 'draft', label: 'Lottery 2026', icon: '🎲', applies: A,
    data: [], render: lotteryPage, mount: lotteryMount,
  });
  MFHFB.pages.register({
    id: 'powerscore', section: 'teams', label: 'Fantasy Power Score', icon: '🕸️', applies: A,
    data: ['teams', '?rosters-live', '?fantasy-power-score'],
    title: ({ data, params }) => { const t = ((data.FANTASY_POWER_SCORE || {}).teams || []).find(x => String(x.id) === String(params[0])); return t ? `Power Score · ${t.name}` : 'Fantasy Power Score'; },
    render: powerScorePage, mount: powerScoreMount,
  });
})();
