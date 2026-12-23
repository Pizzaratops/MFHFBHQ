// ============================================================
//  UNTER DER HAUBE — Flow-Chart: wo die Zahlen herkommen (22.12.2026)
// ============================================================
//  Nach dem Vorbild der alten Taco-Tuesday-Startseite: Quellen → Daten →
//  Berechnung → Seiten, unten auf der Startseite einer Liga. Karte antippen
//  zeigt, woher ein Wert kommt und wo er überall ankommt. Am Handy bleibt dann
//  nur dieser Weg stehen, der Rest klappt weg.
//
//  Jede andere Seite hat unten ihr eigenes kleines Flow-Chart („Woher kommen
//  diese Zahlen?“), nur mit dem Weg zu dieser Seite.
//
//  Inhalt je Sportart: MFHFB.flow.define('nfl', league => ({ nodes, uses, next }) | null),
//  siehe sports/nfl/flow.js und sports/nba/flow.js. Eine Karte (node):
//    { id, stage: 'source'|'data'|'calc', icon, title, text, every,
//      from: [ids], files: [Datendateien], jobs: [Workflows], checks: [Prüfungen],
//      plan: Fahrplan, falls anders als der des Workflows }
//  Die Seiten kommen von selbst dazu: Jede Seite nennt ihre Datendateien
//  (data: […]), daraus entstehen die Verbindungen. Nur was eine Seite selbst
//  rechnet, steht in uses: { seite: [ids] }. only ersetzt die Verbindungen ganz.
//  main: { id: [seiten] } für Karten, die fast jede Seite nebenbei lädt (Kader für die
//  Besitzer-Kürzel): Linien nur zu den Seiten, auf denen sie die Hauptsache sind.
//  next: [[Workflow oder Fahrplan, was dann neu ist, Prüfung?], …] füllt „Als Nächstes“.
//  Fester Termin statt Fahrplan: plan: null und in next [null, Text, Prüfung], der Termin
//  kommt dann aus next der Prüfung (Dynasty-Ränge: dreimal pro Saison).
//
//  Lämpchen, Zeiten und Fahrplan kommen vom Wächter (automation/waechter.js,
//  Branch „status“). Ist eine Quelle nicht aktuell, färbt das alles mit, was daran hängt.
//
//  Einbau: MFHFB.flow.html(ctx) in render(), MFHFB.flow.mount(root, ctx) in mount(),
//  dazu nach Wunsch MFHFB.flow.jump(ctx) im Seitenkopf (Lämpchen, springt zum Flow-Chart).
//  Die kleinen Flow-Charts hängt js/hub.js selbst an (MFHFB.flow.foot).
//  Direkter Link: #/<liga>/home/haube (bzw. die Startseite der Liga: ptshome, usmlive)
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.flow = (function () {
  const REPO = 'Pizzaratops/MFHFBHQ', STATUS = `https://raw.githubusercontent.com/${REPO}/status/status.json`;
  const STAGES = [['source', 'Quellen'], ['data', 'Daten'], ['calc', 'Berechnung'], ['page', 'Seiten']];
  const RANK = { none: -1, ok: 0, late: 1, alarm: 2 }, H = 3600e3;
  const defs = {};
  let cache = null; // Stand des Wächters, 5 Minuten

  const define = (sport, fn) => { defs[sport] = fn; };
  const defOf = league => (league && defs[league.sport] ? defs[league.sport](league) : null);
  // Startseite der Liga wie in js/hub.js: „home“ oder die erste eigene Seite (Banana Boat Crew, US-Manager)
  const homeOf = league => (MFHFB.pages.find(league, 'home') || ((MFHFB.pages.forLeague(league)[0] || {}).pages || [])[0] || { id: 'home' }).id;

  function loadStatus() {
    if (!cache || Date.now() - cache.at > 5 * 60e3) cache = { at: Date.now(), p: fetch(`${STATUS}?t=${Math.floor(Date.now() / 300e3)}`).then(r => (r.ok ? r.json() : null)).catch(() => null) };
    return cache.p;
  }

  // ---------- Zeiten ----------
  function ago(iso) {
    const m = Math.max(1, Math.round((Date.now() - new Date(iso)) / 60e3));
    return m < 60 ? `vor ${m} Min` : m < 48 * 60 ? `vor ${Math.round(m / 60)} Std` : `vor ${Math.round(m / 1440)} Tagen`;
  }
  const TZ = { timeZone: 'Europe/Berlin' }, dayKey = d => new Intl.DateTimeFormat('en-CA', TZ).format(d);
  function when(t) { // „heute 15 Uhr“, „morgen 9 Uhr“, „Di 8 Uhr“, „1. Januar“
    const d = new Date(t), k = dayKey(d), hm = new Intl.DateTimeFormat('de-DE', { ...TZ, hour: 'numeric', minute: '2-digit' }).format(d).replace(/^0/, '').replace(':00', ''), at = `${hm} Uhr`;
    if (k === dayKey(new Date())) return `heute ${at}`;
    if (k === dayKey(new Date(Date.now() + 24 * H))) return `morgen ${at}`;
    return t - Date.now() < 6.5 * 24 * H ? `${new Intl.DateTimeFormat('de-DE', { ...TZ, weekday: 'short' }).format(d).replace('.', '')} ${at}` : new Intl.DateTimeFormat('de-DE', { ...TZ, day: 'numeric', month: 'long' }).format(d);
  }
  // Fahrplan der Workflows (Regeln siehe JOBS in automation/waechter.js): alle vollen Stunden der nächsten acht Tage
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let table = null;
  function hours() {
    const h0 = Math.floor(Date.now() / H) * H;
    if (!table || table[0].t !== h0) {
      const f = new Intl.DateTimeFormat('en-US', { ...TZ, weekday: 'short', hour: '2-digit', hourCycle: 'h23' });
      table = Array.from({ length: 8 * 24 }, (_, i) => { const t = h0 + i * H, d = new Date(t), p = Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value])); return { t, uh: d.getUTCHours(), ud: d.getUTCDay(), bh: Number(p.hour), bd: DAYS.indexOf(p.weekday) + 1 }; });
    }
    return table;
  }
  function nextRun(plan, after = Date.now()) {
    const has = (l, v) => !l || l.includes(v);
    for (const h of plan ? hours() : []) for (const r of plan) {
      if (!has(r.bh, h.bh) || !has(r.uh, h.uh) || !has(r.bd, h.bd) || !has(r.ud, h.ud) || (r.even && h.uh % 2)) continue;
      const t = h.t + (r.min || 0) * 60e3;
      if (t > after) return t;
    }
    return null;
  }

  // ---------- Graph ----------
  function graph(league, def, href) {
    const by = {}, file = {}, base = f => f.replace(/^\?/, '').replace(/^sport:/, '').split('/').pop();
    def.nodes.forEach(n => { by[n.id] = { ...n, from: (n.from || []).slice(), to: [] }; (n.files || []).forEach(f => { file[f] = n.id; }); });
    const above = (id, seen = new Set()) => { (by[id] ? by[id].from : []).forEach(x => { if (!seen.has(x)) { seen.add(x); above(x, seen); } }); return seen; };
    MFHFB.pages.forLeague(league).forEach(s => s.pages.forEach(p => {
      const src = ((def.only || {})[p.id] || [...new Set([...((typeof p.data === 'function' ? p.data(league) : p.data) || []).map(f => file[base(f)]), ...((def.uses || {})[p.id] || [])])]).filter(id => by[id] && !((def.main || {})[id] && !def.main[id].includes(p.id)));
      // Was schon über eine andere Karte ankommt, bekommt keine eigene Linie
      const from = src.filter(a => !src.some(b => b !== a && above(b).has(a)));
      by['p:' + p.id] = { id: 'p:' + p.id, stage: 'page', icon: p.icon, title: p.label, group: s.key, href: href(p.id), from, to: [] };
    }));
    Object.values(by).forEach(n => n.from.forEach(x => { if (by[x]) by[x].to.push(n.id); }));
    const below = (id, seen = new Set()) => { by[id].to.forEach(x => { if (!seen.has(x)) { seen.add(x); below(x, seen); } }); return seen; };
    return { by, list: Object.values(by), above, below };
  }

  // ---------- Stand je Karte ----------
  function states(G, S) {
    const level = Object.fromEntries((S.problems || []).map(p => [p.key, p.level])), memo = {}, facts = n => (n.checks || []).map(c => (S.data || {})[c]).filter(Boolean), jobs = n => (n.jobs || []).map(j => (S.jobs || {})[j]).filter(Boolean);
    const own = n => {
      const l = (n.jobs || []).map(j => { const J = (S.jobs || {})[j]; return level['espn-login'] && /^(bwp|bbc)-/.test(j) ? 'alarm' : J ? J.state : 'ok'; })
        .concat((n.checks || []).map(c => { const D = (S.data || {})[c]; return D && !D.ok ? (level[c] === 'alarm' ? 'alarm' : 'late') : 'ok'; }));
      return l.reduce((a, b) => (RANK[b] > RANK[a] ? b : a), 'ok');
    };
    const oldest = l => l.filter(Boolean).sort()[0] || null;
    const run = id => {
      if (memo[id]) return memo[id];
      const n = G.by[id], o = own(n), up = n.from.map(x => ({ x, s: run(x).state })).sort((a, b) => RANK[b.s] - RANK[a.s])[0];
      const inherited = up && RANK[up.s] > 0 && RANK[up.s] >= RANK[o], blind = !(n.jobs || []).length && !(n.checks || []).length && n.from.every(x => memo[x].state === 'none'); // nichts Messbares davor (von Hand)
      // at: von wann die Daten sind. Weiß eine Prüfung es genauer als der letzte Lauf, zählt sie
      const F = facts(n), wait = F.map(f => f.next).filter(Boolean).sort().pop(), after = wait ? new Date(wait).getTime() : undefined;
      const plans = n.plan === null ? [] : n.plan ? [n.plan] : jobs(n).map(j => j.plan); // plan: null = nur der Termin aus der Prüfung zählt
      const next = plans.length ? Math.min(...plans.map(p => nextRun(p, after) || after || Infinity)) : after || Infinity;
      return (memo[id] = { state: blind ? 'none' : inherited ? up.s : o, because: inherited ? memo[up.x].because || up.x : null, // die eigentliche Ursache, nicht nur die Karte davor
        at: oldest(F.map(f => f.at)) || oldest(jobs(n).map(j => j.ok)), next: Number.isFinite(next) ? next : null, note: F.map(f => f.text).filter(Boolean)[0] || '' });
    };
    G.list.forEach(n => run(n.id));
    return memo;
  }

  // ---------- Als Nächstes ----------
  // Die nächsten Termine der Liga, gleiche Zeiten zusammengefasst
  function upcoming(def, S, n = 5) {
    const at = {};
    (def.next || []).forEach(([job, what, check]) => {
      const plan = Array.isArray(job) ? job : ((S.jobs || {})[job] || {}).plan, wait = check && ((S.data || {})[check] || {}).next, after = wait ? new Date(wait).getTime() : undefined;
      const t = nextRun(plan, after) || after; // Pause länger, als der Fahrplan reicht: der Tag, an dem es weitergeht
      if (t) (at[t] = at[t] || []).push(what);
    });
    return Object.keys(at).map(Number).sort((a, b) => a - b).slice(0, n).map(t => [when(t), at[t].join(', ')]);
  }

  // ---------- Markup ----------
  const cardHtml = (e, n) => `<button type="button" class="fl-card fl-${n.stage}" data-n="${e(n.id)}" aria-pressed="false"><span class="fl-ic">${n.icon}</span><span class="fl-t">${e(n.title)}<small data-age></small></span><i class="fl-dot"></i></button>`;
  function chartHtml(e, G, ids) { // ids: nur diese Karten (kleines Flow-Chart einer Seite)
    let group = null;
    const show = ids ? G.list.filter(n => ids.has(n.id)) : G.list, st = STAGES.filter(([k]) => show.some(n => n.stage === k));
    const cards = key => show.filter(n => n.stage === key).map(n => { const gap = key === 'page' && group && group !== n.group; group = n.group; return (gap ? '<span class="fl-gap"></span>' : '') + cardHtml(e, n); }).join('');
    return `<div class="fl-chart fl-n${st.length}" data-flchart><svg class="fl-lines" aria-hidden="true"></svg>
      ${st.map(([k, l], i) => `<div class="fl-col fl-col-${k}"><h3><b>${i + 1}</b> ${l}</h3><div class="fl-cards">${cards(k)}</div></div>`).join('')}</div>`;
  }
  const panelHtml = '<div class="fl-panel" data-flpanel role="status" hidden></div>';

  function html(ctx) {
    const def = defOf(ctx.league);
    if (!def) return '';
    const e = ctx.ui.esc, G = graph(ctx.league, def, id => ctx.href(id)), saved = ctx.store.get('flow');
    const open = ctx.params && ctx.params[0] === 'haube' ? true : saved ? saved === '1' : window.innerWidth >= 900;
    return `<section class="fl-sec no-fs"><details class="card fl-box"${open ? ' open' : ''}>
      <summary><h2>Unter der Haube</h2><span class="fl-sub">wo die Zahlen herkommen</span><span class="fl-pill" data-flpill hidden></span></summary>
      <div class="fl-body">
        <div data-flmsgs></div>
        <div class="fl-next" data-flnext hidden></div>
        ${chartHtml(e, G)}
        <div class="fl-foot">${(def.notes || []).map(([l, t]) => ctx.ui.tip(e(l), t)).join('')}${MFHFB.entries && MFHFB.entries.switchHtml ? MFHFB.entries.switchHtml(ctx.league) : ''}</div>
        ${panelHtml}
      </div></details></section>`;
  }

  // Kleines Lämpchen für den Seitenkopf, springt nach unten zum Flow-Chart
  const jump = ctx => (defOf(ctx.league) ? '<button type="button" class="fl-jump" data-fljump hidden></button>' : '');

  // ---------- Flow-Chart zum Leben erwecken ----------
  // box = <details> mit Flow-Chart und Kasten; liefert paint(Stand) für Lämpchen und Zeiten
  function wire(box, ctx, G) {
    const e = ctx.ui.esc, chart = box.querySelector('[data-flchart]'), svg = chart.querySelector('svg'), panel = box.querySelector('[data-flpanel]'), body = panel.parentElement, cols = [...chart.querySelectorAll('.fl-col')];
    const el = {}; chart.querySelectorAll('[data-n]').forEach(b => { el[b.dataset.n] = b; });
    let sel = null, ST = null, S = null, back = null; // back = Bildlauf vor dem Antippen (Handy)
    const topOf = (x, sc) => x.getBoundingClientRect().top - (sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top);
    const scroller = () => { let p = box.parentElement; while (p && p !== document.body && !(p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement; return p && p !== document.body ? p : document.scrollingElement; };

    // Linien (nur nebeneinander, am Handy stehen die Stufen untereinander)
    function draw() {
      if (!box.open || !chart.isConnected) return;
      const wide = chart.clientWidth >= (chart.classList.contains('fl-n4') ? 820 : 620);
      chart.classList.toggle('wide', wide);
      if (!wide) { svg.innerHTML = ''; return; }
      const o = chart.getBoundingClientRect(), R = {};
      Object.entries(el).forEach(([id, b]) => { const r = b.getBoundingClientRect(); R[id] = { l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2 }; });
      svg.setAttribute('viewBox', `0 0 ${chart.clientWidth} ${chart.scrollHeight}`);
      svg.innerHTML = G.list.filter(n => R[n.id]).flatMap(n => n.from.filter(x => R[x]).map(x => {
        const a = R[x], b = R[n.id], same = Math.abs(a.l - b.l) < 4, k = same ? 26 : Math.max(24, (b.l - a.r) / 2);
        return `<path data-a="${x}" data-b="${n.id}" d="${same ? `M${a.l},${a.y} C${a.l - k},${a.y} ${b.l - k},${b.y} ${b.l},${b.y}` : `M${a.r},${a.y} C${a.r + k},${a.y} ${b.l - k},${b.y} ${b.l},${b.y}`}"/>`;
      })).join('');
      mark(sel);
    }
    // Weg hervorheben: alles davor und alles danach. Am Handy klappt der Rest weg (css: .fl-col.off, .fl-col.arr)
    function mark(id) {
      const on = id ? new Set([id, ...G.above(id), ...G.below(id)]) : null;
      chart.classList.toggle('sel', !!id);
      Object.entries(el).forEach(([k, b]) => { b.classList.toggle('on', !!on && on.has(k)); b.classList.toggle('me', k === id); b.setAttribute('aria-pressed', String(k === sel)); });
      let first = true;
      cols.forEach(c => { const any = !!c.querySelector('.fl-card.on'); c.classList.toggle('off', !!on && !any); c.classList.toggle('arr', !!on && any && !first); if (any) first = false; });
      svg.querySelectorAll('path').forEach(p => p.classList.toggle('on', !!on && on.has(p.dataset.a) && on.has(p.dataset.b)));
    }
    function show(id) {
      const was = sel, small = !chart.classList.contains('wide'), sc = scroller();
      sel = id === sel ? null : id;
      if (small && sel && !was) back = sc.scrollTop;
      body.classList.toggle('fl-path', small && !!sel); // Handy: erst der Kasten, darunter der Weg
      mark(sel);
      if (!sel) { panel.hidden = true; if (small && back != null) sc.scrollTop = back; back = null; return; }
      const n = G.by[sel], s = ST && ST[sel], pages = [...G.below(sel)].filter(x => G.by[x].stage === 'page').length;
      const chip = x => `<button type="button" class="fl-link" data-go="${e(x)}">${G.by[x].icon} ${e(G.by[x].title)}</button>`;
      const info = [s && s.at ? `Stand ${ago(s.at)}` : '', n.every || (n.stage === 'calc' && !(n.jobs || []).length ? 'rechnet der Browser beim Öffnen' : ''), s && s.note, s && s.next && n.stage !== 'page' && !(s.note || '').includes(when(s.next)) ? `nächstes Mal ${when(s.next)}` : ''].filter(Boolean).join(' · ');
      const wait = s && s.next - Date.now() > 30 * H && RANK[s.state] > 0 ? ` (bringt vor dem ${when(s.next)} nichts)` : '';
      const hand = MFHFB.entries && MFHFB.entries.isOn && MFHFB.entries.isOn() ? (n.jobs || []).filter(j => S && (S.jobs || {})[j]) : [];
      panel.innerHTML = `<div class="fl-ph"><b>${n.icon} ${e(n.title)}</b>${s ? `<i class="fl-dot ${s.state}"></i>` : ''}<button type="button" class="fl-x" aria-label="Schließen">✕</button></div>
        ${n.text ? `<p>${e(n.text)}</p>` : ''}${info ? `<p class="small muted">${e(info)}</p>` : ''}
        ${s && RANK[s.state] > 0 ? `<p class="fl-warn ${s.state}">${s.because ? `Wartet auf „${e(G.by[s.because].title)}“.` : 'Nicht auf dem neuesten Stand.'}</p>` : ''}
        ${n.from.length ? `<div class="fl-rel"><span>kommt aus</span>${n.from.map(chip).join('')}</div>` : ''}
        ${n.to.length ? `<div class="fl-rel"><span>fließt in${n.stage !== 'page' && pages ? ` (${pages} ${pages === 1 ? 'Seite' : 'Seiten'})` : ''}</span>${n.to.map(chip).join('')}</div>` : ''}
        ${hand.length ? `<div class="fl-rel"><span>von Hand${e(wait)}</span>${hand.map(j => `<a class="fl-link" target="_blank" rel="noopener" href="https://github.com/${REPO}/actions/workflows/${e(j)}.yml">🔄 ${e(S.jobs[j].name)} starten</a>`).join('')}</div>` : ''}
        ${n.href ? `<a class="fl-open" href="${e(n.href)}">${e(n.title)} öffnen →</a>` : ''}`;
      panel.hidden = false;
      if (small) sc.scrollTop += topOf(box, sc) - 6;
    }
    chart.addEventListener('click', ev => { const b = ev.target.closest('[data-n]'); if (b) show(b.dataset.n); });
    panel.addEventListener('click', ev => { const g = ev.target.closest('[data-go]'); if (g) show(g.dataset.go); else if (ev.target.closest('.fl-x')) show(sel); });
    if (window.matchMedia('(hover: hover)').matches) {
      // Nur nebeneinander: Untereinander klappt mark() Karten weg, dann rutscht das Ziel unter dem Finger davon
      // (schmales Fenster am PC, Handys, die sich als Mausgerät melden)
      chart.addEventListener('mouseover', ev => { const b = ev.target.closest('[data-n]'); if (b && !sel && chart.classList.contains('wide')) mark(b.dataset.n); });
      chart.addEventListener('mouseleave', () => { if (!sel) mark(null); });
    }
    box.addEventListener('toggle', draw);
    if (window.ResizeObserver) new ResizeObserver(draw).observe(chart); else window.addEventListener('resize', draw);
    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

    return {
      show,
      paint(status, st) {
        S = status; ST = st;
        Object.entries(el).forEach(([id, b]) => {
          const s = ST[id]; b.querySelector('.fl-dot').className = `fl-dot ${s.state}`;
          b.querySelector('[data-age]').textContent = s.at && G.by[id].stage !== 'page' ? ago(s.at) : '';
        });
        draw();
      },
    };
  }

  // ---------- Startseite ----------
  function mount(root, ctx) {
    const box = root.querySelector('.fl-sec .fl-box'), def = defOf(ctx.league);
    if (!box || !def) return;
    const e = ctx.ui.esc, G = graph(ctx.league, def, id => ctx.href(id)), W = wire(box, ctx, G);
    const goto = () => { box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    box.addEventListener('toggle', () => ctx.store.set('flow', box.open ? '1' : '0'));
    if (ctx.params && ctx.params[0] === 'haube') { ctx.params.length = 0; setTimeout(goto, 60); }

    loadStatus().then(S => {
      const pill = box.querySelector('[data-flpill]');
      if (!pill.isConnected) return;
      pill.hidden = false;
      if (!S || !S.checked) { pill.textContent = 'Stand nicht abrufbar'; return; }
      const mine = (S.problems || []).filter(p => (p.leagues || []).includes(ctx.league.key)), alarm = mine.some(p => p.level === 'alarm'), old = Date.now() - new Date(S.checked) > 6 * H;
      const state = alarm ? 'alarm' : mine.length || old ? 'late' : 'ok';
      pill.className = `fl-pill ${state}`;
      const word = `<i class="fl-dot ${state}"></i>${alarm ? 'Störung' : mine.length ? (mine.length === 1 ? '1 Hinweis' : `${mine.length} Hinweise`) : old ? 'Wächter schweigt' : 'Alles aktuell'}`;
      pill.innerHTML = `${word}<small> · geprüft ${ago(S.checked)}</small>`;
      const up = root.querySelector('[data-fljump]');
      if (up) { up.innerHTML = word; up.title = 'Wo die Zahlen herkommen'; up.hidden = false; up.addEventListener('click', goto); }
      box.querySelector('[data-flmsgs]').innerHTML = mine.map(p => `<div class="fl-msg ${p.level === 'alarm' ? 'alarm' : 'late'}"><b>${e(p.title)}</b> ${e(p.text)} <small>${p.level === 'alarm' ? 'Ist gemeldet.' : p.job ? 'Wird gerade von selbst repariert.' : 'Wird beobachtet.'}</small></div>`).join('');
      const soon = upcoming(def, S), nx = box.querySelector('[data-flnext]');
      if (soon.length) { nx.innerHTML = `<b>⏱️ Als Nächstes</b><ul>${soon.map(([t, w]) => `<li><b>${e(t)}</b> ${e(w)}</li>`).join('')}</ul>`; nx.hidden = false; }
      W.paint(S, states(G, S));
    });
  }

  // ---------- Kleines Flow-Chart unter jeder Seite ----------
  function foot(root, ctx, page) {
    const def = page && page.id !== homeOf(ctx.league) ? defOf(ctx.league) : null;
    if (!def || root.querySelector('.fl-src')) return;
    const e = ctx.ui.esc, G = graph(ctx.league, def, id => ctx.href(id)), me = 'p:' + page.id, n = G.by[me];
    if (!n || !n.from.length) return;
    const box = document.createElement('details');
    box.className = 'fl-src no-fs no-share';
    box.innerHTML = '<summary><i class="fl-dot none"></i><span>Woher kommen diese Zahlen?</span><small></small></summary><div class="fl-src-b"></div>';
    root.append(box);
    let W = null;
    const status = loadStatus().then(S => {
      if (!S || !S.checked) return null;
      const ST = states(G, S), s = ST[me], why = s.because && G.by[s.because];
      box.querySelector('summary .fl-dot').className = `fl-dot ${s.state}`;
      box.querySelector('summary small').textContent = RANK[s.state] > 0 && why ? `wartet auf „${why.title}“` : s.state === 'ok' ? 'alles aktuell' : '';
      return { S, ST };
    });
    box.addEventListener('toggle', () => {
      if (!box.open || W) return;
      box.querySelector('.fl-src-b').innerHTML = `${chartHtml(e, G, G.above(me))}${panelHtml}<a class="fl-open" href="${e(ctx.href(homeOf(ctx.league), 'haube'))}">Ganzes Flow-Chart →</a>`;
      W = wire(box, ctx, G);
      status.then(x => { if (x) W.paint(x.S, x.ST); });
    });
  }

  return { define, html, jump, mount, foot, nextRun };
})();
