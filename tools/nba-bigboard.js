// ============================================================
//  Tool (NBA, Dynasty/Keeper): Rookie Big Board     (seit 29.12.2026)
// ============================================================
//  #/<liga>/bigboard            Rangliste des nächsten Jahrgangs, als Profil oder mit NBA-Stats
//  #/<liga>/bigboard/<Name>     dasselbe mit geöffnetem Spieler (teilbar)
//  #/<liga>/bigboard/2026       Archiv: letzter Jahrgang mit den Berichten von damals (tools/nba-labs.js)
//  #/<liga>/prospects[/<Jahr>]  alte Adresse, leitet hierher um
//
//  Die einzige Big-Board-Seite. Ersetzt „Prospect DB“ (2026/2027) und das alte „Big Board“ (Stat Sheet 2026).
//  Rang und Tier: Beyaz (sports/nba/data/draft2027.js, import-big-board.js). Alles andere rechnet das
//  College-Scouting-Modell: sports/cbb/data/bigboard-profiles.js (build-bigboard-profiles.js, täglich im CBB Sync).
//  Das Modell ändert den Rang nie.
// ============================================================

(function () {
  const N = () => MFHFB.nba;
  const A = { sport: ['nba'], keepers: [true] };
  const YEAR = 2027, ARCHIVE = 2026;
  const TIER_COLORS = ['#e84a27', '#e09a1f', '#3f9f6d', '#2a8fc9', '#8a78e6', '#d9577a', '#4aa89a', '#8792a2', '#a08a72'];
  const CAT = [['pts', 'PTS', 1], ['tpm', '3PM', 1], ['reb', 'REB', 1], ['ast', 'AST', 1], ['stl', 'STL', 1], ['blk', 'BLK', 1], ['fgPct', 'FG%', 1], ['ftPct', 'FT%', 1], ['to', 'TO', 1]];
  const LBL = Object.fromEntries(CAT.map(c => [c[0], c[1]]));
  // Archetypen aus train-nba-statline.py: [Name, was das heißt]
  const ARCH = {
    star: ['Go-to-Scorer', 'Viele Punkte, dazu Assists und ein sicherer Wurf. Der Mittelpunkt der Offense.'],
    pg: ['Spielmacher mit Wurf', 'Assists und Dreier, gute Freiwurfquote. Wenig Rebounds und Blocks.'],
    steals: ['Defensiv-Playmaker', 'Steals und Assists auf hohem Niveau, eher wenig Punkte.'],
    shooter: ['Shooter', 'Lebt vom Dreier, gute Freiwurfquote. Sonst wenig in den anderen Kategorien.'],
    role: ['3-and-D-Rollenspieler', 'Ordentlich Dreier und Steals, wenig Punkte, durchwachsene FG%.'],
    allround: ['Allround-Forward', 'Überall um den Durchschnitt, keine große Schwäche, keine große Stärke.'],
    energy: ['Energie-Forward', 'Rebounds, Steals und Blocks ohne Wurf. Schwach bei Freiwürfen und Dreiern.'],
    big: ['Scoring Big', 'Punkte, Rebounds und Blocks bei guter FG%, kaum Dreier.'],
    rim: ['Rim-Runner', 'Blocks, Rebounds und starke FG%. Keine Dreier, schwache Freiwürfe.'],
  };
  const GROUPS = [['', 'Alle'], ['G', 'Guards'], ['W', 'Wings'], ['B', 'Bigs']];
  const defaults = { view: 'profil', per: 'game', q: '', grp: '', arch: '' };
  const getState = ctx => ({ ...defaults, ...ctx.store.getJSON('rookieboard', {}) });

  const de = (x, d = 1) => (x == null || isNaN(x) ? '–' : Number(x).toFixed(d).replace('.', ','));
  const pct = x => `${Math.round(100 * x)} %`;
  const dat = d => String(d || '').slice(0, 10).split('-').reverse().join('.');
  const tierNo = p => parseInt(String(p.tier).replace(/\D/g, ''), 10) || 1;
  const tierCol = t => TIER_COLORS[(t - 1) % TIER_COLORS.length];
  const prof = (ctx, p) => ((ctx.data.BIG_BOARD_PROFILES || {}).p || {})[N().key(p.name)] || {};
  const meta = ctx => (ctx.data.BIG_BOARD_PROFILES || {}).meta || null;
  const konsens = (ctx, p) => { const k = N().key(p.name); return ((ctx.data.PROSPECT_BOARD_NBA || {}).players || []).find(x => N().key(x.name) === k) || null; };
  const archName = k => (ARCH[k] || [k])[0];
  // Zählstats pro 36 Min. → pro Spiel mit den erwarteten Minuten; Quoten bleiben
  const nbaVal = (n, k, per) => (/Pct$/.test(k) || per === '36' ? n.p36[k] : n.p36[k] * n.mpg / 36);
  const fmt = (k, x) => (x == null ? '–' : /Pct$/.test(k) ? de(x, 1) : de(x, k === 'stl' || k === 'blk' ? 2 : 1));

  function chips(ctx, n, dir) {
    const list = n[dir];
    if (!list.length) return '<span class="muted rb-none">keine klare</span>';
    return list.map(k => `<span class="rb-chip ${dir}" title="Erwartet pro 36 Min.: ${fmt(k, n.p36[k])} · besser als ${n.pct[k]} % der NBA-Rotationsspieler">${LBL[k]}</span>`).join('');
  }

  // Warum es keine Projektion gibt
  function gap(q) {
    return q.intl ? 'Spielt nicht am College. Unten steht die echte Statistik aus Europa oder Australien.' : 'Noch keine College-Statistik.';
  }

  function visible(ctx, st) {
    const hit = N().search(st.q);
    return (ctx.data.DRAFT_2027 || []).filter(p => {
      const q = prof(ctx, p);
      return hit(p.name, p.school, q.pos || p.pos) && (!st.grp || q.b === st.grp) && (!st.arch || (q.nba && q.nba.arch.length && q.nba.arch[0][0] === st.arch));
    });
  }

  // ---------- Ansicht „Profil“ ----------
  function row(ctx, p) {
    const e = ctx.ui.esc, q = prof(ctx, p), n = q.nba, a = n && n.arch[0];
    const small = n && (q.old || q.min[0] < ((meta(ctx) || {}).reliableMin || 250));
    return `<button type="button" class="rb-row" data-open="${p.pick}" style="--c:${tierCol(tierNo(p))}">
      <span class="rb-num">${p.pick}</span>
      <span class="rb-who"><b>${e(p.name)}</b><small>${e([q.pos || p.pos, p.school, q.cl, q.age ? de(q.age) + ' J.' : ''].filter(Boolean).join(' · '))}${small ? ` <i title="${q.old ? 'Noch kein Spiel in dieser Saison, Werte aus der Vorsaison' : `Erst ${q.min[0]} Minuten in dieser Saison`}">wenig Daten</i>` : ''}</small></span>
      ${n ? `<span class="rb-arch">${a ? `${e(archName(a[0]))} <small>${a[1]} %</small>` : '<span class="muted">offen</span>'}</span>
      <span class="rb-cats"><small class="rb-cap">Stärken</small>${chips(ctx, n, 'up')}</span>
      <span class="rb-cats"><small class="rb-cap">Schwächen</small>${chips(ctx, n, 'down')}</span>
      <span class="rb-ch"><b>${pct(q.fan)}</b><small>Top 150</small></span>` : `<span class="rb-gap muted">${gap(q).split('. ')[0].replace(/\.$/, '')}</span>`}
    </button>`;
  }
  function profileView(ctx, list) {
    let t = 0;
    return `<div class="rb-list"><div class="rb-head" aria-hidden="true"><span>#</span><span>Spieler</span><span>NBA-Archetyp</span><span>NBA-Stärken</span><span>NBA-Schwächen</span><span>Top 150</span></div>${list.map(p => {
      const k = tierNo(p), h = k !== t ? `<h2 class="rb-tier" style="--c:${tierCol(k)}">Tier ${k}</h2>` : ''; t = k;
      return h + row(ctx, p);
    }).join('')}</div>`;
  }

  // ---------- Ansicht „NBA-Stats“ ----------
  function statsView(ctx, list, st) {
    const e = ctx.ui.esc, rows = list.filter(p => prof(ctx, p).nba), miss = list.length - rows.length;
    return `<div class="table-wrap"><table class="table compact rb-table"><thead><tr><th class="num">#</th><th>Spieler</th><th>Pos</th><th class="num" title="Erwartete Minuten pro Spiel, falls er es in die NBA schafft">MIN</th>${CAT.map(c => `<th class="num">${c[1]}</th>`).join('')}<th class="num" title="Chance auf eine Saison mit 40+ Spielen und 18+ Minuten in den ersten 4 Jahren">Rotation</th><th class="num" title="Chance auf eine Top-150-Saison in 9-Cat in den ersten 4 Jahren">Top 150</th></tr></thead><tbody>
      ${rows.map(p => { const q = prof(ctx, p), n = q.nba; return `<tr class="clickable" data-open="${p.pick}" tabindex="0"><td class="num rank">${p.pick}</td><td class="strong">${e(p.name)} <small class="muted">${e(p.school)}</small></td><td class="muted">${e(q.pos || p.pos || '')}</td><td class="num">${de(n.mpg)}</td>
        ${CAT.map(([k]) => `<td class="num" style="${N().heat((n.pct[k] - 50) / 20)}" title="Besser als ${n.pct[k]} % der NBA-Rotationsspieler">${fmt(k, nbaVal(n, k, st.per))}</td>`).join('')}<td class="num">${pct(q.rot)}</td><td class="num">${pct(q.fan)}</td></tr>`; }).join('')}
    </tbody></table></div>${miss ? `<p class="muted small">${miss} Spieler ohne College-Statistik fehlen in dieser Ansicht.</p>` : ''}`;
  }

  const bodyHtml = (ctx, st) => { const L = visible(ctx, st); return L.length ? (st.view === 'stats' ? statsView(ctx, L, st) : profileView(ctx, L)) : ctx.ui.empty('Kein Spieler gefunden', 'Suche oder Filter anpassen.', '🔎'); };

  // ---------- Spieler ----------
  function player(ctx, p) {
    const e = ctx.ui.esc, q = prof(ctx, p), n = q.nba, M = meta(ctx), K = konsens(ctx, p), t = tierNo(p);
    const chip = x => `<span class="lab-chip">${x}</span>`;
    const facts = [q.pos || p.pos, p.school, q.cl, q.ht ? q.ht.replace('-', "'") : null, q.age ? `${de(q.age)} Jahre am Draft-Tag` : null].filter(Boolean).map(x => chip(e(x))).join('') + (K ? chip(`Konsens-Board #${K.rank}`) : '');
    const li = (L, cls) => (L.length ? `<ul class="rb-ul ${cls}">${L.map(x => `<li title="Besser als ${x[2]} % der späteren Draftees seiner Rolle"><span>${e(x[0])}</span><b>${e(x[1])}</b></li>`).join('')}</ul>` : '<p class="muted small">Nichts sticht heraus.</p>');
    const nli = dir => (n[dir].length ? `<ul class="rb-ul ${dir}">${n[dir].map(k => { const h = M.bt[k][dir === 'up' ? 'hi' : 'lo']; return `<li title="Im Test war diese Einschätzung in ${pct(h[1])} von ${h[0]} Fällen richtig"><span>${LBL[k]}</span><b>${fmt(k, n.p36[k])}${/Pct$/.test(k) ? ' %' : ' pro 36'}</b></li>`; }).join('')}</ul>` : '<p class="muted small">Keine klare.</p>');
    let body;
    if (n) {
      const small = q.old ? 'Hat in dieser Saison noch nicht gespielt. Alles hier kommt aus der Vorsaison.' : q.min[0] < M.reliableMin ? `Erst ${q.min[0]} Minuten in dieser Saison${q.min[1] ? ', die Vorsaison zählt halb mit' : ''}. Unter ${M.reliableMin} Minuten ist das nur ein erster Eindruck.` : '';
      const a = n.arch[0];
      body = `${small ? `<div class="note">⚠️ ${small}</div>` : ''}
        <h3 class="rb-h3">Archetyp in der NBA</h3>
        ${n.arch.map(([k, x]) => `<div class="rb-abar"><span>${e(archName(k))}</span><div><i style="width:${x}%"></i></div><b>${x} %</b></div>`).join('') || '<p class="muted small">Zu offen für eine Einordnung.</p>'}
        ${a ? `<p class="small rb-adesc">${e((ARCH[a[0]] || [])[1] || '')} <span class="muted">So spielen zum Beispiel ${e(((M.examples || {})[a[0]] || []).slice(0, 3).join(', '))}.</span></p>` : ''}
        <div class="rb-two">
          <section><h3 class="rb-h3">Heute im College</h3><h4>Stärken</h4>${li(q.now.up, 'up')}<h4>Schwächen</h4>${li(q.now.down, 'down')}</section>
          <section><h3 class="rb-h3">Erwartet in der NBA</h3><h4>Stärken</h4>${nli('up')}<h4>Schwächen</h4>${nli('down')}</section>
        </div>
        <h3 class="rb-h3">Vom College in die NBA</h3>
        <div class="table-wrap"><table class="table compact" data-nosort><thead><tr><th></th>${CAT.map(c => `<th class="num">${c[1]}</th>`).join('')}</tr></thead><tbody>
          <tr><td>College pro 36 <small class="muted">${q.c36y - 1}/${String(q.c36y).slice(2)}</small></td>${CAT.map(([k]) => `<td class="num">${fmt(k, q.c36[k])}</td>`).join('')}</tr>
          <tr><td class="strong">NBA pro 36</td>${CAT.map(([k]) => `<td class="num strong" style="${N().heat((n.pct[k] - 50) / 20)}">${fmt(k, n.p36[k])}</td>`).join('')}</tr>
          <tr><td class="muted">± üblicher Fehler</td>${CAT.map(([k]) => `<td class="num muted">${fmt(k, M.bt[k].err)}</td>`).join('')}</tr>
          <tr><td>NBA pro Spiel <small class="muted">${de(n.mpg)} Min.</small></td>${CAT.map(([k]) => `<td class="num">${fmt(k, nbaVal(n, k, 'game'))}</td>`).join('')}</tr>
        </tbody></table></div>
        <p class="muted small">Schnitt der ersten vier NBA-Jahre, falls er es schafft. Chance auf eine feste Rolle: <b>${pct(q.rot)}</b>, auf eine Top-150-Saison: <b>${pct(q.fan)}</b>.</p>`;
    } else {
      body = `<div class="note">${gap(q)} Für andere Ligen ist die Umrechnung in NBA-Zahlen nicht geprüft, deshalb steht hier keine Projektion.</div>
        ${q.intl ? `<div class="table-wrap"><table class="table compact" data-nosort><thead><tr><th>Saison</th><th>Liga</th><th class="num">Sp.</th><th class="num">MIN</th><th class="num">PTS</th><th class="num">REB</th><th class="num">AST</th><th class="num">STL</th><th class="num">BLK</th><th class="num">3PM</th><th class="num">TS%</th></tr></thead><tbody>${q.intl.map(s => `<tr><td>${e(s[0])}</td><td>${e(s[1])} <small class="muted">${e(s[2])}</small></td>${s.slice(3).map((x, i) => `<td class="num">${i ? de(x) : x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}`;
    }
    const cs = q.cs ? q.id : !n && K ? 'intl:' + encodeURIComponent(K.name) : null;
    MFHFB.ui.modal('rookieModal', `<div class="dna-modal-box lab-scout rb-modal" style="--c:${tierCol(t)}">
      <div class="dna-modal-head"><div><div class="lab-kicker">#${p.pick} · Tier ${t}</div><h2 class="lab-sname display">${e(p.name)}</h2><div class="lab-pmeta">${facts}</div></div>
        <button type="button" class="dna-modal-x" data-close aria-label="Schließen">✕</button></div>
      ${body}
      ${p.scouting ? `<h3 class="rb-h3">Notiz von MFHFB <small class="muted">${dat(p.noteAsof)}</small></h3><p class="small">${e(p.scouting)}</p>` : ''}
      <div class="rb-links">${cs && MFHFB.pages.find(ctx.league, 'collegescouting') ? `<a class="lab-extlink" href="${ctx.href('collegescouting', cs)}" data-close>🎓 Ganzes Profil im College Scouting</a>` : ''}${p.link ? `<a class="lab-extlink" href="${e(p.link)}" target="_blank" rel="noopener">🎬 Grinding Tape</a>` : ''}</div>
    </div>`);
  }

  // ---------- Seite ----------
  const isArchive = ctx => ctx.params[0] === String(ARCHIVE);
  const yearTabs = ctx => `<div class="seg" role="tablist">${[[YEAR, ctx.href('bigboard')], [ARCHIVE, ctx.href('bigboard', String(ARCHIVE))]].map(([y, h]) => { const on = (y === ARCHIVE) === isArchive(ctx); return `<a class="seg-btn${on ? ' active' : ''}" href="${h}" role="tab" aria-selected="${on}">${y}</a>`; }).join('')}</div>`;

  function method(ctx) {
    const M = meta(ctx); if (!M) return '';
    const B = M.bt, r = k => de(B[k].r, 2);
    return `<details class="ls-punt rb-how"><summary>Wie entstehen die Profile?</summary><div class="rb-howb">
      <p><b>Rang und Tier</b> sind die Rangliste von MFHFB. Das Modell ändert daran nichts.</p>
      <p><b>NBA-Stats</b> funktionieren wie Expected Stats: Es zählt, was Spieler mit diesem College-Profil in ihren ersten vier NBA-Jahren wirklich gebracht haben. Gelernt aus ${M.n} Spielern der Jahrgänge ${M.years[0]} bis ${M.years[1]}. Dreier kommen zum Beispiel aus Versuchen, Quote und Freiwurfquote.</p>
      <p><b>Wie gut trifft das?</b> Test an ${M.nTest} Spielern, die das Modell nicht kannte (1,00 wäre perfekt): REB ${r('reb')}, BLK ${r('blk')}, AST ${r('ast')}, 3PM ${r('tpm')}, FG% ${r('fgPct')}, STL ${r('stl')}, FT% ${r('ftPct')}, TO ${r('to')}, PTS ${r('pts')}. Punkte und Minuten (${r('mpg')}) sind am unsichersten.</p>
      <p><b>NBA-Stärken und -Schwächen</b> heißen: im oberen oder unteren Drittel der NBA-Rotationsspieler. Im Test stimmte die Richtung je nach Kategorie in ${pct(Math.min(...CAT.map(([k]) => Math.min(B[k].hi[1], B[k].lo[1]))))} bis ${pct(Math.max(...CAT.map(([k]) => Math.max(B[k].hi[1], B[k].lo[1]))))} der Fälle, am schwächsten bei Punkten als Stärke.</p>
      <p><b>Archetyp:</b> neun Gruppen aus echten NBA-Saisons. Die wahrscheinlichste Gruppe war im Test in ${pct(M.arch.top1)} der Fälle richtig, eine der ersten zwei in ${pct(M.arch.top2)}. Reines Raten nach Position käme auf ${pct(M.arch.base1)} und ${pct(M.arch.base2)}.</p>
      <p><b>Stärken und Schwächen im College</b> vergleichen mit späteren Draftees derselben Rolle, nicht mit allen College-Spielern.</p>
      <p>Nicht drin: Spannweite, Verletzungen, Einsatz und alles, was man nur mit den Augen sieht. Quellen: Barttorvik (College), Basketball Monster (NBA).</p></div></details>`;
  }

  function render(ctx) {
    const { data, ui } = ctx, e = ui.esc; N().init(data);
    if (isArchive(ctx)) {
      return `<div class="page-head"><h1 class="page-title display">🗂️ Rookie Big Board 2026</h1><div class="page-sub">Archiv: die Berichte vor dem Draft, dazu Pick und heutiges Team in der Liga.</div></div>
        <div class="controls">${yearTabs(ctx)}<input type="search" class="search" placeholder="Name, Schule oder Position …" data-aq aria-label="Prospects durchsuchen"></div>
        <div data-body>${MFHFB.nbaDraftArchive.html(ctx, '')}</div>`;
    }
    const L = data.DRAFT_2027, BM = data.BIG_BOARD_META || {}, M = meta(ctx), st = getState(ctx);
    if (!Array.isArray(L) || !L.length) return ui.empty('Kein Board geladen', 'draft2027.js fehlt.', '🗂️');
    const seg = (key, opts, label) => `<div class="seg" role="group" aria-label="${label}">${opts.map(([v, l]) => `<button type="button" class="seg-btn${st[key] === v ? ' active' : ''}" data-set="${key}:${v}" aria-pressed="${st[key] === v}">${l}</button>`).join('')}</div>`;
    return `<div class="page-head"><h1 class="page-title display">🗂️ Rookie Big Board ${YEAR}</h1>
        <div class="page-sub">Rangliste von MFHFB vom ${dat(BM.asof)}: ${L.length} Talente in ${BM.tiers} Tiers.${M ? ` Profile mit College-Statistik${M.statsAt ? ` vom ${dat(M.statsAt)}` : ''}.` : ''} Antippen zeigt den ganzen Steckbrief.</div></div>
      ${M && M.cache ? '<div class="note">⚠️ Vorläufig: Die College-Statistik ist noch von Mitte November, weil Barttorvik gerade nicht erreichbar war. Der nächste Abruf um 7 Uhr ersetzt sie.</div>' : ''}
      <div class="controls">${yearTabs(ctx)}${seg('view', [['profil', 'Profil'], ['stats', 'NBA-Stats']], 'Ansicht')}
        <input type="search" class="search" placeholder="Name, Schule oder Position …" value="${e(st.q)}" data-q aria-label="Big Board durchsuchen">
        ${seg('grp', GROUPS, 'Rolle')}
        <select class="tr-select" data-arch aria-label="NBA-Archetyp"><option value="">Alle Archetypen</option>${Object.entries(ARCH).map(([k, v]) => `<option value="${k}"${st.arch === k ? ' selected' : ''}>${e(v[0])}</option>`).join('')}</select>
        ${st.view === 'stats' ? seg('per', [['game', 'Pro Spiel'], ['36', 'Pro 36 Min.']], 'Bezug') : ''}</div>
      ${method(ctx)}
      <div data-body>${bodyHtml(ctx, st)}</div>`;
  }

  function mount(root, ctx) {
    const body = root.querySelector('[data-body]');
    if (!body) return;
    if (isArchive(ctx)) {
      const q = root.querySelector('[data-aq]');
      q.addEventListener('input', () => { body.innerHTML = MFHFB.nbaDraftArchive.html(ctx, q.value); });
      body.addEventListener('click', ev => { const b = ev.target.closest('[data-scout]'); if (b) MFHFB.nbaDraftArchive.open(ctx, Number(b.dataset.scout)); });
      return;
    }
    const L = ctx.data.DRAFT_2027 || [];
    const save = (patch, full) => { ctx.store.setJSON('rookieboard', { ...getState(ctx), ...patch }); if (full) ctx.refresh(); else body.innerHTML = bodyHtml(ctx, getState(ctx)); };
    const open = el => { const p = L.find(x => x.pick === Number(el.dataset.open)); if (p) player(ctx, p); };
    root.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { const [k, v] = b.dataset.set.split(':'); save({ [k]: v }, true); }));
    root.querySelector('[data-q]').addEventListener('input', ev => save({ q: ev.target.value }));
    root.querySelector('[data-arch]').addEventListener('change', ev => save({ arch: ev.target.value }));
    body.addEventListener('click', ev => { const b = ev.target.closest('[data-open]'); if (b) open(b); });
    body.addEventListener('keydown', ev => { const b = ev.key === 'Enter' && ev.target.closest('tr[data-open]'); if (b) open(b); });
    if (ctx.params[0]) { const k = N().key(decodeURIComponent(ctx.params[0])), p = L.find(x => N().key(x.name) === k); if (p) player(ctx, p); }
  }

  MFHFB.pages.register({
    id: 'bigboard', section: 'draft', label: 'Rookie Big Board', icon: '🗂️', applies: A,
    // Das Archiv braucht andere Dateien als das Board, beide sind klein genug für einen Abruf
    data: ['teams', '?rosters-live', '?sport:aliases', 'sport:draft2027', '?./sports/cbb/data/bigboard-profiles', '?sport:prospect-board-nba', '?sport:draft2026', '?sport:nba-draft'],
    title: ctx => `Rookie Big Board ${isArchive(ctx) ? ARCHIVE : YEAR}`, render, mount,
  });
  MFHFB.pages.register({
    id: 'prospects', nav: false, section: 'draft', label: 'Rookie Big Board', icon: '🗂️', applies: A, data: [], title: () => 'Rookie Big Board',
    render: ctx => { const h = ctx.href('bigboard', ...(ctx.params[0] === String(ARCHIVE) ? [String(ARCHIVE)] : [])); setTimeout(() => location.replace(h), 0); return '<div class="muted cs-pad">Weiter zum Rookie Big Board …</div>'; },
  });
})();
