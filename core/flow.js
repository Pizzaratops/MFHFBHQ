// ============================================================
//  UNTER DER HAUBE — Flow-Chart: wo die Zahlen herkommen (22.12.2026)
// ============================================================
//  Nach dem Vorbild der alten Taco-Tuesday-Startseite: Quellen → Daten →
//  Berechnung → Seiten, unten auf der Startseite einer Liga. Karte antippen
//  zeigt, woher ein Wert kommt und wo er überall ankommt.
//
//  Inhalt je Sportart: MFHFB.flow.define('nfl', league => ({ nodes, uses }) | null),
//  siehe sports/nfl/flow.js. Eine Karte (node):
//    { id, stage: 'source'|'data'|'calc', icon, title, text, every,
//      from: [ids], files: [Datendateien], jobs: [Workflows], checks: [Prüfungen] }
//  Die Seiten kommen von selbst dazu: Jede Seite nennt ihre Datendateien
//  (data: […]), daraus entstehen die Verbindungen. Nur was eine Seite selbst
//  rechnet, steht in uses: { seite: [ids] }. only ersetzt die Verbindungen ganz.
//
//  Die Lämpchen kommen vom Wächter (automation/waechter.js, Branch „status“).
//  Ist eine Quelle nicht aktuell, färbt das alles mit, was daran hängt.
//
//  Einbau: MFHFB.flow.html(ctx) in render(), MFHFB.flow.mount(root, ctx) in mount(),
//  dazu nach Wunsch MFHFB.flow.jump(ctx) im Seitenkopf (Lämpchen, springt zum Flow-Chart).
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.flow = (function () {
  const STATUS = 'https://raw.githubusercontent.com/Pizzaratops/MFHFBHQ/status/status.json';
  const STAGES = [['source', 'Quellen'], ['data', 'Daten'], ['calc', 'Berechnung'], ['page', 'Seiten']];
  const RANK = { none: -1, ok: 0, late: 1, alarm: 2 };
  const defs = {};
  let cache = null; // Stand des Wächters, 5 Minuten

  const define = (sport, fn) => { defs[sport] = fn; };
  const defOf = league => (league && defs[league.sport] ? defs[league.sport](league) : null);

  function loadStatus() {
    if (!cache || Date.now() - cache.at > 5 * 60e3) cache = { at: Date.now(), p: fetch(`${STATUS}?t=${Math.floor(Date.now() / 300e3)}`).then(r => (r.ok ? r.json() : null)).catch(() => null) };
    return cache.p;
  }
  function ago(iso) {
    const m = Math.max(1, Math.round((Date.now() - new Date(iso)) / 60e3));
    return m < 60 ? `vor ${m} Min` : m < 48 * 60 ? `vor ${Math.round(m / 60)} Std` : `vor ${Math.round(m / 1440)} Tagen`;
  }

  // ---------- Graph ----------
  function graph(league, def, href) {
    const by = {}, file = {};
    def.nodes.forEach(n => { by[n.id] = { ...n, from: (n.from || []).slice(), to: [] }; (n.files || []).forEach(f => { file[f] = n.id; }); });
    const above = (id, seen = new Set()) => { (by[id] ? by[id].from : []).forEach(x => { if (!seen.has(x)) { seen.add(x); above(x, seen); } }); return seen; };
    MFHFB.pages.forLeague(league).forEach(s => s.pages.forEach(p => {
      const src = ((def.only || {})[p.id] || [...new Set([...((typeof p.data === 'function' ? p.data(league) : p.data) || []).map(f => file[f.replace(/^\?/, '').replace(/^sport:/, '')]), ...((def.uses || {})[p.id] || [])])]).filter(id => by[id]);
      // Was schon über eine andere Karte ankommt, bekommt keine eigene Linie
      const from = src.filter(a => !src.some(b => b !== a && above(b).has(a)));
      by['p:' + p.id] = { id: 'p:' + p.id, stage: 'page', icon: p.icon, title: p.label, group: s.key, href: href(p.id), from, to: [] };
    }));
    Object.values(by).forEach(n => n.from.forEach(x => { if (by[x]) by[x].to.push(n.id); }));
    const below = (id, seen = new Set()) => { by[id].to.forEach(x => { if (!seen.has(x)) { seen.add(x); below(x, seen); } }); return seen; };
    return { by, list: Object.values(by), above, below };
  }

  // ---------- Stand je Karte ----------
  function states(G, S, league) {
    const level = Object.fromEntries((S.problems || []).map(p => [p.key, p.level])), memo = {};
    const own = n => {
      const l = (n.jobs || []).map(j => { const J = (S.jobs || {})[j]; return level['espn-login'] && /^bwp-/.test(j) ? 'alarm' : J ? J.state : 'ok'; })
        .concat((n.checks || []).map(c => { const D = (S.data || {})[c]; return D && !D.ok ? (level[c] === 'alarm' ? 'alarm' : 'late') : 'ok'; }));
      return l.reduce((a, b) => (RANK[b] > RANK[a] ? b : a), 'ok');
    };
    const at = n => (n.jobs || []).map(j => ((S.jobs || {})[j] || {}).ok).filter(Boolean).sort()[0] || null; // ältester zählt
    const run = id => {
      if (memo[id]) return memo[id];
      const n = G.by[id], o = own(n), up = n.from.map(x => ({ x, s: run(x).state })).sort((a, b) => RANK[b.s] - RANK[a.s])[0];
      const inherited = up && RANK[up.s] > RANK[o], blind = !(n.jobs || []).length && !(n.checks || []).length && n.from.every(x => memo[x].state === 'none'); // nichts Messbares davor (von Hand)
      return (memo[id] = { state: blind ? 'none' : inherited ? up.s : o, because: inherited ? up.x : null, at: at(n), note: (n.checks || []).map(c => ((S.data || {})[c] || {}).text).filter(Boolean)[0] || '' });
    };
    G.list.forEach(n => run(n.id));
    return memo;
  }

  // ---------- Markup ----------
  function html(ctx) {
    const def = defOf(ctx.league);
    if (!def) return '';
    const e = ctx.ui.esc, G = graph(ctx.league, def, id => ctx.href(id)), saved = ctx.store.get('flow');
    const open = saved ? saved === '1' : window.innerWidth >= 900;
    const card = n => `<button type="button" class="fl-card fl-${n.stage}" data-n="${e(n.id)}" aria-pressed="false"><span class="fl-ic">${n.icon}</span><span class="fl-t">${e(n.title)}<small data-age></small></span><i class="fl-dot"></i></button>`;
    let group = null;
    const cards = key => G.list.filter(n => n.stage === key).map(n => { const gap = key === 'page' && group && group !== n.group; group = n.group; return (gap ? '<span class="fl-gap"></span>' : '') + card(n); }).join('');
    return `<section class="fl-sec no-fs"><details class="card fl-box"${open ? ' open' : ''}>
      <summary><h2>Unter der Haube</h2><span class="fl-sub">wo die Zahlen herkommen</span><span class="fl-pill" data-flpill hidden></span></summary>
      <div class="fl-body">
        <div data-flmsgs></div>
        <div class="fl-chart" data-flchart><svg class="fl-lines" aria-hidden="true"></svg>
          ${STAGES.map(([k, l], i) => `<div class="fl-col fl-col-${k}"><h3><b>${i + 1}</b> ${l}</h3><div class="fl-cards">${cards(k)}</div></div>`).join('')}</div>
        <div class="fl-foot">${(def.notes || []).map(([l, t]) => ctx.ui.tip(e(l), t)).join('')}${MFHFB.entries && MFHFB.entries.switchHtml ? MFHFB.entries.switchHtml(ctx.league) : ''}</div>
        <div class="fl-panel" data-flpanel role="status" hidden></div>
      </div></details></section>`;
  }

  // Kleines Lämpchen für den Seitenkopf, springt nach unten zum Flow-Chart
  const jump = ctx => (defOf(ctx.league) ? '<button type="button" class="fl-jump" data-fljump hidden></button>' : '');

  function mount(root, ctx) {
    const box = root.querySelector('.fl-box'), def = defOf(ctx.league);
    if (!box || !def) return;
    const e = ctx.ui.esc, G = graph(ctx.league, def, id => ctx.href(id)), chart = box.querySelector('[data-flchart]'), svg = chart.querySelector('svg'), panel = box.querySelector('[data-flpanel]');
    const el = {}; chart.querySelectorAll('[data-n]').forEach(b => { el[b.dataset.n] = b; });
    let sel = null, ST = null;

    // Linien (nur nebeneinander, am Handy stehen die Stufen untereinander)
    function draw() {
      if (!box.open || !chart.isConnected) return;
      const wide = chart.clientWidth >= 820;
      chart.classList.toggle('wide', wide);
      if (!wide) { svg.innerHTML = ''; return; }
      const o = chart.getBoundingClientRect(), R = {};
      Object.entries(el).forEach(([id, b]) => { const r = b.getBoundingClientRect(); R[id] = { l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2 }; });
      svg.setAttribute('viewBox', `0 0 ${chart.clientWidth} ${chart.scrollHeight}`);
      svg.innerHTML = G.list.flatMap(n => n.from.filter(x => R[x]).map(x => {
        const a = R[x], b = R[n.id], same = Math.abs(a.l - b.l) < 4, k = same ? 26 : Math.max(24, (b.l - a.r) / 2);
        return `<path data-a="${x}" data-b="${n.id}" d="${same ? `M${a.l},${a.y} C${a.l - k},${a.y} ${b.l - k},${b.y} ${b.l},${b.y}` : `M${a.r},${a.y} C${a.r + k},${a.y} ${b.l - k},${b.y} ${b.l},${b.y}`}"/>`;
      })).join('');
      mark(sel);
    }
    // Weg hervorheben: alles davor und alles danach
    function mark(id) {
      const on = id ? new Set([id, ...G.above(id), ...G.below(id)]) : null;
      chart.classList.toggle('sel', !!id);
      Object.entries(el).forEach(([k, b]) => { b.classList.toggle('on', !!on && on.has(k)); b.classList.toggle('me', k === id); b.setAttribute('aria-pressed', String(k === sel)); });
      svg.querySelectorAll('path').forEach(p => p.classList.toggle('on', !!on && on.has(p.dataset.a) && on.has(p.dataset.b)));
    }
    function show(id) {
      sel = id === sel ? null : id; mark(sel);
      if (!sel) { panel.hidden = true; return; }
      const n = G.by[sel], s = ST && ST[sel], pages = [...G.below(sel)].filter(x => G.by[x].stage === 'page').length;
      const chip = x => `<button type="button" class="fl-link" data-go="${e(x)}">${G.by[x].icon} ${e(G.by[x].title)}</button>`;
      const when = [s && s.at ? `Stand ${ago(s.at)}` : '', n.every || (n.stage === 'calc' && !(n.jobs || []).length ? 'rechnet der Browser beim Öffnen' : ''), s && s.note].filter(Boolean).join(' · ');
      panel.innerHTML = `<div class="fl-ph"><b>${n.icon} ${e(n.title)}</b>${s ? `<i class="fl-dot ${s.state}"></i>` : ''}<button type="button" class="fl-x" aria-label="Schließen">✕</button></div>
        ${n.text ? `<p>${e(n.text)}</p>` : ''}${when ? `<p class="small muted">${e(when)}</p>` : ''}
        ${s && RANK[s.state] > 0 ? `<p class="fl-warn ${s.state}">${s.because ? `Wartet auf „${e(G.by[s.because].title)}“.` : 'Nicht auf dem neuesten Stand.'}</p>` : ''}
        ${n.from.length ? `<div class="fl-rel"><span>kommt aus</span>${n.from.map(chip).join('')}</div>` : ''}
        ${n.to.length ? `<div class="fl-rel"><span>fließt in${n.stage !== 'page' && pages ? ` (${pages} ${pages === 1 ? 'Seite' : 'Seiten'})` : ''}</span>${n.to.map(chip).join('')}</div>` : ''}
        ${n.href ? `<a class="fl-open" href="${e(n.href)}">${e(n.title)} öffnen →</a>` : ''}`;
      panel.hidden = false;
    }
    chart.addEventListener('click', ev => { const b = ev.target.closest('[data-n]'); if (b) show(b.dataset.n); });
    panel.addEventListener('click', ev => { const g = ev.target.closest('[data-go]'); if (g) show(g.dataset.go); else if (ev.target.closest('.fl-x')) show(sel); });
    if (window.matchMedia('(hover: hover)').matches) {
      chart.addEventListener('mouseover', ev => { const b = ev.target.closest('[data-n]'); if (b && !sel) mark(b.dataset.n); });
      chart.addEventListener('mouseleave', () => { if (!sel) mark(null); });
    }
    box.addEventListener('toggle', () => { ctx.store.set('flow', box.open ? '1' : '0'); draw(); });
    if (window.ResizeObserver) new ResizeObserver(draw).observe(chart); else window.addEventListener('resize', draw);
    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

    loadStatus().then(S => {
      const pill = box.querySelector('[data-flpill]');
      if (!pill.isConnected) return;
      pill.hidden = false;
      if (!S || !S.checked) { pill.textContent = 'Stand nicht abrufbar'; return; }
      ST = states(G, S, ctx.league);
      const mine = (S.problems || []).filter(p => (p.leagues || []).includes(ctx.league.key)), alarm = mine.some(p => p.level === 'alarm'), old = Date.now() - new Date(S.checked) > 6 * 3600e3;
      const state = alarm ? 'alarm' : mine.length || old ? 'late' : 'ok';
      pill.className = `fl-pill ${state}`;
      const word = `<i class="fl-dot ${state}"></i>${alarm ? 'Störung' : mine.length ? (mine.length === 1 ? '1 Hinweis' : `${mine.length} Hinweise`) : old ? 'Wächter schweigt' : 'Alles aktuell'}`;
      pill.innerHTML = `${word}<small> · geprüft ${ago(S.checked)}</small>`;
      const up = root.querySelector('[data-fljump]');
      if (up) { up.innerHTML = word; up.title = 'Wo die Zahlen herkommen'; up.hidden = false; up.addEventListener('click', () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); }
      box.querySelector('[data-flmsgs]').innerHTML = mine.map(p => `<div class="fl-msg ${p.level === 'alarm' ? 'alarm' : 'late'}"><b>${e(p.title)}</b> ${e(p.text)} <small>${p.level === 'alarm' ? 'Ist gemeldet.' : p.job ? 'Wird gerade von selbst repariert.' : 'Wird beobachtet.'}</small></div>`).join('');
      Object.entries(el).forEach(([id, b]) => {
        const s = ST[id]; b.querySelector('.fl-dot').className = `fl-dot ${s.state}`;
        const a = b.querySelector('[data-age]'); a.textContent = s.at && G.by[id].stage !== 'page' ? ago(s.at) : '';
      });
      draw();
    });
  }

  return { define, html, jump, mount };
})();
