// ============================================================
//  MFHFB HQ — Shell (Routing, Landing, Liga-Ansicht, Switch Leagues)
// ============================================================
//  Routen (hash-basiert, wie in den bisherigen Seiten):
//    #/                 → Landing mit den Liga-Kacheln
//    #/<liga>           → Liga-Ansicht
//    #/commish          → „✍️ Eintragen“ auf diesem Gerät einschalten; mit /<liga>/<art>/… dahinter
//                         öffnet sich gleich das Formular (Links in den Mails des Aufstellungs-Checks)
//    #/<liga>/<rest>    → Liga-Ansicht, <rest> wird als Hash an die
//                         eingebettete Seite durchgereicht (Deep-Links,
//                         Reload bleibt auf derselben Unterseite).
//
//  Phase 0: jede Liga hat mode 'legacy' → bisherige Seite im iframe.
//  Gleiche Origin (pizzaratops.github.io), daher können wir den Hash der
//  eingebetteten Seite lesen und in die äußere URL spiegeln.
//
//  localStorage: alle Seiten unter pizzaratops.github.io teilen sich die
//  Origin → Keys hier IMMER mit Präfix "mfhfb:".
// ============================================================

(function () {
  'use strict';

  const store = {
    get(k) { try { return localStorage.getItem('mfhfb:' + k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('mfhfb:' + k, v); } catch (e) { /* privat/blockiert: egal */ } },
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byKey = key => LEAGUES.find(l => l.key === key) || null;

  const el = {
    landing: document.getElementById('viewLanding'),
    league: document.getElementById('viewLeague'),
    groups: document.getElementById('leagueGroups'),
    resume: document.getElementById('resume'),
    current: document.getElementById('currentLeague'),
    openTab: document.getElementById('openTab'),
    switchBtn: document.getElementById('switchBtn'),
    switchMenu: document.getElementById('switchMenu'),
    frame: document.getElementById('leagueFrame'),
    frameWrap: document.getElementById('frameWrap'),
    loading: document.getElementById('frameLoading'),
    versionBtn: document.getElementById('versionBtn'),
    native: document.getElementById('nativeView'),
    nativeNav: document.getElementById('nativeNav'),
    nativeMain: document.getElementById('nativeMain'),
  };

  let activeKey = null;      // Liga, die gerade im iframe geladen ist
  let frameInnerHash = '';   // zuletzt gesehener Hash der eingebetteten Seite

  // ---------------- Routing ----------------
  function parseRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    if (!h) return { league: null, sub: '' };
    const i = h.indexOf('/');
    const key = i < 0 ? h : h.slice(0, i);
    return { league: byKey(key), sub: i < 0 ? '' : h.slice(i + 1) };
  }

  function route() {
    // #/commish: ✍️ Eintragen auf diesem Gerät einschalten (core/entries-form.js)
    if (/^#\/?commish(\/|$)/.test(location.hash)) { MFHFB.entries.setOn(true); history.replaceState(null, '', '#/'); }
    const { league, sub } = parseRoute();
    closeMenu();
    if (!league) {
      if (location.hash && location.hash !== '#/' && location.hash !== '#') history.replaceState(null, '', '#/');
      showLanding();
    } else {
      showLeague(league, sub);
    }
  }

  // ---------------- Landing ----------------
  function leagueCard(l) {
    const native = l.mode === 'native' || l.embed;
    return `
      <a class="league-card" href="#/${l.key}" style="--card-accent:${l.accent};--card-accent2:${l.accent2}">
        <div class="league-card-head">
          <div class="league-emoji" aria-hidden="true">${l.emoji}</div>
          <div>
            <div class="league-name display">${esc(l.name)}</div>
            <div class="league-short">${esc(l.short)}</div>
          </div>
        </div>
        <div class="chips">
          <span class="chip">${esc(l.platform)}</span>
          <span class="chip">${esc(l.format)}</span>
        </div>
        <div class="league-card-foot">
          <span class="status${native ? ' native' : ''}">${native ? 'Im HQ' : 'Bisherige Seite'}</span>
          <span class="go">Öffnen →</span>
        </div>
      </a>`;
  }

  function renderLanding() {
    // Zahl der Ligen im Untertitel mitzählen lassen (stand fest auf „Sieben“)
    const hc = document.getElementById('heroCount'), words = ['Null', 'Eine', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn', 'Elf', 'Zwölf'];
    if (hc) hc.textContent = words[LEAGUES.length] || String(LEAGUES.length);
    el.groups.innerHTML = Object.keys(SPORTS).map(sport => {
      const leagues = LEAGUES.filter(l => l.sport === sport);
      if (!leagues.length) return '';
      return `
        <section class="sport-group">
          <h2 class="sport-title">${SPORTS[sport].emoji} ${esc(SPORTS[sport].label)}</h2>
          <div class="league-grid">${leagues.map(leagueCard).join('')}</div>
        </section>`;
    }).join('') + (typeof HUB_TOOLS !== 'undefined' && HUB_TOOLS.length ? `
        <section class="sport-group">
          <h2 class="sport-title">🧰 Werkzeuge</h2>
          <div class="league-grid">${HUB_TOOLS.map(toolCard).join('')}</div>
        </section>` : '');
  }

  function toolCard(t) {
    return `
      <a class="league-card" href="${esc(t.href)}" style="--card-accent:${t.accent};--card-accent2:${t.accent2}">
        <div class="league-card-head">
          <div class="league-emoji" aria-hidden="true">${t.emoji}</div>
          <div>
            <div class="league-name display">${esc(t.name)}</div>
            <div class="league-short">${esc(t.short)}</div>
          </div>
        </div>
        <div class="chips">${(t.chips || []).map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>
        <div class="league-card-foot">
          <span class="status native">Im HQ</span>
          <span class="go">Öffnen →</span>
        </div>
      </a>`;
  }

  function showLanding() {
    document.title = 'MFHFB HQ';
    document.body.removeAttribute('data-league');
    el.league.hidden = true;
    el.landing.hidden = false;
    const last = byKey(store.get('lastLeague'));
    if (last) {
      el.resume.innerHTML = `<a href="#/${last.key}">${last.emoji} Weiter zu ${esc(last.name)} →</a>`;
      el.resume.hidden = false;
    } else {
      el.resume.hidden = true;
    }
  }

  // ---------------- Liga-Ansicht ----------------
  function frameUrl(l, sub) { return l.legacyUrl + (sub ? '#' + sub : ''); }

  function showLeague(l, sub) {
    el.landing.hidden = true;
    el.league.hidden = false;
    document.body.setAttribute('data-league', l.key);
    document.documentElement.style.setProperty('--league-accent', l.accent);
    document.documentElement.style.setProperty('--league-accent2', l.accent2);
    el.current.innerHTML = `<span aria-hidden="true">${l.emoji}</span><span class="name">${esc(l.name)}</span>`;
    el.openTab.href = frameUrl(l, sub);
    store.set('lastLeague', l.key);
    renderMenu(l.key);

    const native = useNative(l);
    // Umschalter alte/neue Seite: bei Vorschau-Ligen immer, sonst nur auf der alten Seite als Weg
    // zurück. Zur alten Seite (Archiv) geht es seit dem 24.12.2026 über „☰ Alle Seiten“, ganz unten.
    el.versionBtn.hidden = !(l.legacyUrl && (l.nativePreview || (l.mode === 'native' && !native)));
    el.versionBtn.title = 'Zwischen bisheriger Seite und neuer Version wechseln';
    el.versionBtn.setAttribute('aria-pressed', String(native));
    el.versionBtn.innerHTML = native ? '↩ <span class="hide-sm">Bisherige Seite</span>' : '✨ <span class="hide-sm">Neue Version</span>';
    el.openTab.hidden = native;
    el.frameWrap.hidden = native;
    el.native.hidden = !native;

    if (native) {
      // Eingebettete Seite abräumen (spart Speicher, und beim Zurückwechseln
      // wird sie frisch geladen statt einen alten Stand zu zeigen).
      if (activeKey) { loadFrame('about:blank', ''); activeKey = null; }
      renderNative(l, sub);
      return;
    }

    if (activeKey === l.key) {
      // Gleiche Liga, nur andere Unterseite (z.B. Browser-Zurück / Deep-Link).
      if (sub !== frameInnerHash) {
        try { el.frame.contentWindow.location.hash = sub; } catch (e) { el.frame.src = frameUrl(l, sub); }
      }
      return;
    }
    activeKey = l.key;
    frameInnerHash = sub;
    document.title = `${l.short} · MFHFB HQ`;
    el.loading.hidden = false;
    loadFrame(frameUrl(l, sub), l.name);
  }

  // ---------------- Native Liga-Ansicht ----------------
  // 'native' für alle, oder Vorschau per Button (pro Liga gemerkt).
  function useNative(l) {
    // Umgestellte Ligen: neu, außer man hat bewusst auf die alte Seite gewechselt
    if (l.mode === 'native') return !l.legacyUrl || store.get(l.key + ':native') !== '0';
    return !!l.nativePreview && store.get(l.key + ':native') === '1';
  }

  // ---------------- Navigation (neu geordnet am 24.12.2026) ----------------
  //  Gruppen, Reihenfolge und der eine Satz je Seite stehen in core/menu.js, hier wird nur gezeichnet.
  //  PC: Seitenleiste. Ein Klick auf eine Gruppe öffnet ihre erste Seite (oder die, die man dort in diesem
  //  Besuch zuletzt offen hatte) und klappt sie auf. Der Pfeil klappt nur auf und zu; so geöffnete Gruppen
  //  werden je Liga gemerkt, sonst ist nur die Gruppe der aktuellen Seite offen.
  //  Handy: oben ☰ und die Gruppen, darunter die Seiten der aktuellen Gruppe.
  const lastPage = {}; // <liga>:<gruppe> → zuletzt offene Seite, nur für diesen Besuch

  function renderNav(l, page, href) {
    const groups = MFHFB.pages.forLeague(l), cur = page ? groups.find(g => g.pages.some(p => p.id === page.id)) : null;
    if (cur) lastPage[l.key + ':' + cur.key] = page.id;
    const isCur = id => !!page && page.id === id, here = id => (isCur(id) ? ' aria-current="page"' : ''), act = on => (on ? ' active' : '');
    const goto = g => { const p = g !== cur && lastPage[l.key + ':' + g.key]; return href(g.pages.some(x => x.id === p) ? p : g.pages[0].id); };
    // Zwischenzeile („Für Tüftler“, „Archiv“), sobald ein neuer Abschnitt beginnt
    const parts = (g, tag, item) => { let last = ''; return g.pages.map(p => { const cut = p.part && p.part !== last ? `<${tag} class="nav-part">${esc(p.part)}</${tag}>` : ''; last = p.part; return cut + item(p); }).join(''); };
    const icon = i => `<span class="nav-icon" aria-hidden="true">${i}</span>`;
    const seiten = MFHFB.pages.find(l, 'seiten');

    let opened = [];
    try { opened = JSON.parse(store.get(l.key + ':navauf') || '[]'); } catch (e) { opened = []; }
    const item = p => `<a class="nav-item${act(isCur(p.id))}" href="${href(p.id)}" title="${esc(p.label + (p.info ? ': ' + p.info : ''))}"${here(p.id)}>${icon(p.icon)}<span>${esc(p.label)}</span></a>`;
    const desk = groups.map(g => {
      if (g.pages.length === 1 || g.key === 'home') return g.pages.map(item).join('');
      const open = g === cur || opened.includes(g.key);
      return `<div class="nav-group${open ? ' open' : ''}${g === cur ? ' current' : ''}">
        <div class="nav-row"><a class="nav-item" href="${goto(g)}" title="${esc(g.label + ': ' + g.pages.map(p => p.label).join(' · '))}">${icon(g.icon)}<span>${esc(g.label)}</span></a>
          <button type="button" class="nav-caret" data-navsec="${g.key}" aria-expanded="${open}" aria-label="${esc(g.label)} auf- oder zuklappen"></button></div>
        <div class="nav-pages">${parts(g, 'div', item)}</div>
      </div>`;
    }).join('');

    const mini = store.get('navmini') === '1';
    el.native.classList.toggle('nav-mini', mini);
    const top = `<div class="nav-top">${seiten ? `<a class="nav-item${act(isCur('seiten'))}" href="${href('seiten')}" title="Alle Seiten, kurz erklärt"${here('seiten')}>${icon('☰')}<span>Alle Seiten</span></a>` : '<span></span>'}
      <button type="button" class="nav-toggle" data-navmini aria-pressed="${mini}" title="${mini ? 'Seitenleiste ausklappen' : 'Seitenleiste einklappen'}">${mini ? '»' : '«'}</button></div>`;

    const mob = `<div class="nav-secs">${seiten ? `<a class="nav-sec nav-all${act(isCur('seiten'))}" href="${href('seiten')}" aria-label="Alle Seiten" title="Alle Seiten"${here('seiten')}>☰</a>` : ''}${groups.map(g => {
      const one = g.pages.length === 1, home = g.key === 'home', name = one ? g.pages[0].label : g.label;
      return `<a class="nav-sec${act(g === cur)}" href="${goto(g)}"${g === cur ? ' aria-current="true"' : ''}${home ? ` aria-label="${esc(name)}" title="${esc(name)}"` : ''}><span aria-hidden="true">${home ? g.icon : one ? g.pages[0].icon || g.icon : g.icon}</span>${home ? '' : `<span>${esc(name)}</span>`}</a>`;
    }).join('')}</div>
      ${cur && cur.pages.length > 1 ? `<div class="nav-sub">${parts(cur, 'span', p => `<a class="nav-subitem${act(isCur(p.id))}" href="${href(p.id)}"${here(p.id)}>${esc(p.label)}</a>`)}</div>` : ''}`;

    // Neu hier? Eine Zeile auf der Startseite der Liga, bis man „Alle Seiten“ kennt
    const hint = seiten && page && cur && cur.key === 'home' && newcomer()
      ? `<div class="nav-hint"><a href="${href('seiten')}">👋 <b>Neu hier?</b> Unter ☰ steht, was jede Seite kann.</a><button type="button" data-navhint aria-label="Hinweis ausblenden">✕</button></div>` : '';
    if (page && page.id === 'seiten') known();

    el.nativeNav.innerHTML = `<div class="nav-desk">${top}${desk}</div><div class="nav-mob">${mob}</div>${hint}`;
    // Handy: aktuelle Gruppe und Seite ins Bild holen
    el.nativeNav.querySelectorAll('.nav-secs, .nav-sub').forEach(row => {
      const a = row.querySelector('.active:not(.nav-all)');
      if (a && row.scrollWidth > row.clientWidth) row.scrollLeft = a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2;
    });
    el.nativeNav.dataset.league = l.key;
  }

  // Wer die Seite schon länger nutzt, braucht den Hinweis nicht: Die alte Navigation hat sich je Gruppe die
  // letzte Seite gemerkt (navlast). Neue Geräte sehen ihn höchstens zwölfmal.
  const known = () => store.set('menu-bekannt', '99');
  (function cleanOldKeys() {
    try {
      const old = Object.keys(localStorage).filter(k => /^mfhfb:[^:]+:nav(last:|open$)/.test(k));
      if (old.some(k => !/:navlast:home$/.test(k))) known();
      old.forEach(k => localStorage.removeItem(k));
    } catch (e) { /* privat/blockiert: egal */ }
  })();
  function newcomer() {
    const n = +(store.get('menu-bekannt') || 0);
    if (n < 12) store.set('menu-bekannt', String(n + 1));
    return n < 12;
  }

  let renderSeq = 0; // verwirft verspätete Antworten, wenn man schnell weiterklickt

  function renderNative(l, sub) {
    const parts = sub.split('/').filter(Boolean).map(decodeURIComponent);
    let page = MFHFB.pages.find(l, parts[0] || 'home');
    if (!page) {
      page = MFHFB.pages.find(l, 'home') || MFHFB.pages.forLeague(l)[0]?.pages[0];
      if (sub) history.replaceState(null, '', '#/' + l.key);
    }
    const params = page && page.id === parts[0] ? parts.slice(1) : [];
    const href = (id, ...p) => '#/' + [l.key, id, ...p.map(x => encodeURIComponent(x))].join('/');

    renderNav(l, page, href);

    if (!page) {
      el.nativeMain.innerHTML = MFHFB.ui.empty('Noch keine Seiten', 'Für diese Liga ist noch kein Tool freigeschaltet.', '🚧');
      return;
    }

    const seq = ++renderSeq;
    el.nativeMain.innerHTML = `<div class="native-loading"><div class="spinner"></div>Lade ${esc(page.label)} …</div>`;
    // Liga-bezogener Speicher für Tool-Einstellungen (mfhfb:<liga>:<key>)
    const leagueStore = {
      get: k => store.get(l.key + ':' + k),
      set: (k, v) => store.set(l.key + ':' + k, v),
      getJSON(k, fallback) { try { const v = store.get(l.key + ':' + k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
      setJSON(k, v) { store.set(l.key + ':' + k, JSON.stringify(v)); },
    };
    // Sport-bezogener Speicher (mfhfb:sport-<sport>:<key>, seit 15.10.2026): Einstellungen,
    // die für alle Ligen eines Sports gleich sein sollen (z. B. Projection-Gewichte).
    const sp = 'sport-' + l.sport + ':';
    const sportStore = {
      get: k => store.get(sp + k),
      set: (k, v) => store.set(sp + k, v),
      getJSON(k, fallback) { try { const v = store.get(sp + k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
      setJSON(k, v) { store.set(sp + k, JSON.stringify(v)); },
    };
    let firstPaint = true;
    // Jede NBA- und NFL-Seite bekommt die Alias-Liste mit, sonst findet key() „Bam Knight“ dort nicht als „Zonovan Knight“ (24.12.2026)
    const files = (typeof page.data === 'function' ? page.data(l) : page.data) || [];
    MFHFB.data.load(l, ['nba', 'nfl'].includes(l.sport) && !files.some(f => /sport:aliases$/.test(f)) ? files.concat('?sport:aliases') : files)
      .then(data => {
        if (l.sport === 'nfl') MFHFB.nflNames.aliases(data); else MFHFB.nba.aliases(data, l.sport);
        const ctx = { league: l, data, params, href, ui: MFHFB.ui, store: leagueStore, sportStore };
        // Neu zeichnen ohne Routenwechsel (z.B. nach Klick auf einen
        // Modus-Umschalter). Daten sind gecacht, daher sofort.
        ctx.refresh = () => {
          if (seq !== renderSeq) return;
          const y = el.native.scrollTop, my = el.nativeMain.scrollTop;
          paint(ctx).then(() => { el.native.scrollTop = y; el.nativeMain.scrollTop = my; })
            .catch(err => { console.error(err); el.nativeMain.innerHTML = MFHFB.ui.empty('Fehler beim Anzeigen', err.message, '⚠️'); });
        };
        return ctx;
      })
      .then(ctx => (seq === renderSeq ? paint(ctx) : null))
      .catch(err => {
        if (seq !== renderSeq) return;
        console.error(err);
        el.nativeMain.innerHTML = MFHFB.ui.empty('Daten konnten nicht geladen werden', err.message, '⚠️');
      });

    function paint(ctx) {
      return Promise.resolve().then(() => page.render(ctx)).then(html => {
        if (seq !== renderSeq) return;
        resetPageListeners();
        el.nativeMain.innerHTML = html;
        if (page.mount) page.mount(el.nativeMain, ctx);
        MFHFB.ui.explainify(el.nativeMain); // class="explain" → Tooltip an der Überschrift
        // Wochen-/Jahresleisten: gewählter Eintrag sichtbar (W16 stand am Handy außerhalb)
        el.nativeMain.querySelectorAll('.week-picker').forEach(p => { const a = p.querySelector('.active'); if (a && p.scrollWidth > p.clientWidth) p.scrollLeft = a.offsetLeft - p.offsetLeft - (p.clientWidth - a.offsetWidth) / 2; });
        const t = page.title ? page.title(ctx) : page.label;
        document.title = `${t} · ${l.short} · MFHFB HQ`;
        if (MFHFB.share) MFHFB.share.decorate(el.nativeMain, l);
        if (MFHFB.flow) MFHFB.flow.foot(el.nativeMain, ctx, page); // „Woher kommen diese Zahlen?“ (core/flow.js)
        if (firstPaint) {
          firstPaint = false;
          el.nativeMain.focus({ preventScroll: true });
          el.native.scrollTop = 0; el.nativeMain.scrollTop = 0;
        }
      });
    }
  }

  // ---------------- Seiten-Listener aufräumen (11.11.2026) ----------------
  //  #nativeMain bleibt über alle Seiten bestehen. Tools hängen in mount() Listener
  //  direkt daran (root.addEventListener) – die blieben nach dem Seitenwechsel und
  //  nach jedem ctx.refresh() aktiv: Klicks auf anderen Seiten liefen in alte Handler
  //  (z. B. US-Manager-Sortierung → TypeError auf der CBB-Seite), und nach einem
  //  Refresh feuerten Handler doppelt. Jetzt bekommt jeder an #nativeMain gehängte
  //  Listener das Abbruch-Signal der aktuellen Seite; vor jedem Zeichnen wird es ausgelöst.
  let pageAC = null;
  const nmAdd = el.nativeMain.addEventListener.bind(el.nativeMain);
  el.nativeMain.addEventListener = function (type, fn, opts) {
    const o = opts && typeof opts === 'object' ? Object.assign({}, opts) : { capture: !!opts };
    if (pageAC && !o.signal) o.signal = pageAC.signal;
    return nmAdd(type, fn, o);
  };
  function resetPageListeners() { if (pageAC) pageAC.abort(); pageAC = new AbortController(); }

  // Später nachgeladene Teile (mount, Teil-Updates) ebenfalls „entschlacken“
  new MutationObserver(muts => {
    if (muts.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.classList.contains('explain') || n.querySelector('.explain'))))) MFHFB.ui.explainify(el.nativeMain);
  }).observe(el.nativeMain, { childList: true, subtree: true });

  // Seitenleiste: ein-/ausklappen, Gruppen auf-/zuklappen, Hinweis ausblenden (einmal delegiert)
  el.nativeNav.addEventListener('click', e => {
    const t = e.target.closest('[data-navmini]');
    if (t) {
      const mini = !el.native.classList.contains('nav-mini');
      store.set('navmini', mini ? '1' : '0');
      el.native.classList.toggle('nav-mini', mini);
      t.setAttribute('aria-pressed', String(mini));
      t.title = mini ? 'Seitenleiste ausklappen' : 'Seitenleiste einklappen';
      t.textContent = mini ? '»' : '«';
      return;
    }
    if (e.target.closest('[data-navhint]')) { known(); e.target.closest('.nav-hint').remove(); return; }
    const b = e.target.closest('[data-navsec]');
    if (!b) return;
    const key = el.nativeNav.dataset.league + ':navauf', sec = b.dataset.navsec, g = b.closest('.nav-group'), open = !g.classList.contains('open');
    let opened = [];
    try { opened = JSON.parse(store.get(key) || '[]'); } catch (err) { opened = []; }
    g.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open));
    store.set(key, JSON.stringify(open ? [...new Set([...opened, sec])] : opened.filter(x => x !== sec)));
  });

  el.versionBtn.addEventListener('click', () => {
    const l = byKey(parseRoute().league?.key);
    if (!l) return;
    store.set(l.key + ':native', useNative(l) ? '0' : '1');
    // Unterseiten-Namen der alten und neuen Version passen nicht zusammen →
    // beim Umschalten auf der Startseite der Liga landen.
    if (location.hash === '#/' + l.key) route(); else location.hash = '#/' + l.key;
  });

  // Bei jedem Liga-Wechsel ein FRISCHES iframe statt nur src zu ändern:
  // eine src-Änderung an einem bestehenden iframe legt einen eigenen
  // History-Eintrag an → "Zurück" würde dann nur den iframe-Inhalt auf die
  // vorige Liga zurückschalten, während oben noch die neue Liga steht.
  // Ein neu eingefügtes iframe navigiert ohne History-Eintrag.
  function loadFrame(url, title) {
    const f = document.createElement('iframe');
    f.id = 'leagueFrame';
    f.title = title;
    f.setAttribute('referrerpolicy', 'same-origin');
    f.addEventListener('load', onFrameLoad);
    f.src = url;
    el.frame.replaceWith(f);
    el.frame = f;
  }

  // Hash + Titel der eingebetteten Seite in die äußere URL spiegeln, damit
  // Reload/Teilen auf derselben Unterseite landet. replaceState statt
  // pushState: die Navigation im iframe erzeugt schon selbst einen
  // History-Eintrag, sonst müsste man für jeden Schritt zweimal "Zurück".
  function syncFromFrame() {
    const l = byKey(activeKey);
    if (!l) return;
    let inner = '', title = '', href = '';
    try {
      href = el.frame.contentWindow.location.href;
      inner = el.frame.contentWindow.location.hash.replace(/^#/, '');
      title = el.frame.contentDocument.title || '';
    } catch (e) { return; } // andere Origin (z.B. lokal als Datei geöffnet) → kein Spiegeln
    // Absicherung: nur spiegeln, wenn das iframe wirklich die aktive Liga zeigt.
    if (!href.startsWith(l.legacyUrl)) return;
    frameInnerHash = inner;
    const want = '#/' + l.key + (inner ? '/' + inner : '');
    if (location.hash !== want && parseRoute().league) history.replaceState(null, '', want);
    el.openTab.href = frameUrl(l, inner);
    document.title = (title ? title + ' · ' : l.short + ' · ') + 'MFHFB HQ';
  }

  function onFrameLoad(e) {
    if (e.currentTarget !== el.frame) return; // Load eines bereits ersetzten iframes
    if (el.frame.getAttribute('src') === 'about:blank' || !el.frame.getAttribute('src')) return;
    el.loading.hidden = true;
    try {
      el.frame.contentWindow.addEventListener('hashchange', syncFromFrame);
    } catch (err) { /* andere Origin */ }
    syncFromFrame();
  }

  // ---------------- Switch Leagues ----------------
  function renderMenu(currentKey) {
    el.switchMenu.innerHTML = Object.keys(SPORTS).map(sport => {
      const leagues = LEAGUES.filter(l => l.sport === sport);
      return `
        <div class="switch-group-label">${SPORTS[sport].emoji} ${esc(SPORTS[sport].label)}</div>
        ${leagues.map(l => `
          <a class="switch-item" role="menuitem" href="#/${l.key}" style="--item-accent:${l.accent}"
             aria-current="${l.key === currentKey}">
            <span class="dot"></span><span>${l.emoji} ${esc(l.name)}</span><span class="meta">${esc(l.platform)}</span>
          </a>`).join('')}`;
    }).join('') + `
      <div class="switch-divider"></div>
      <a class="switch-item" role="menuitem" href="#/" style="--item-accent:var(--brand)"><span class="dot"></span><span>🏠 Alle Ligen</span></a>`;
  }

  function openMenu() {
    el.switchMenu.hidden = false;
    el.switchBtn.setAttribute('aria-expanded', 'true');
    const cur = el.switchMenu.querySelector('[aria-current="true"]') || el.switchMenu.querySelector('.switch-item');
    if (cur) cur.focus();
  }
  function closeMenu() {
    if (el.switchMenu.hidden) return;
    el.switchMenu.hidden = true;
    el.switchBtn.setAttribute('aria-expanded', 'false');
  }
  el.switchBtn.addEventListener('click', e => {
    e.stopPropagation();
    el.switchMenu.hidden ? openMenu() : closeMenu();
  });
  el.switchMenu.addEventListener('click', e => { if (e.target.closest('.switch-item')) closeMenu(); });
  el.switchMenu.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...el.switchMenu.querySelectorAll('.switch-item')];
    const i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
  });
  document.addEventListener('click', e => { if (!e.target.closest('.switch-wrap')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !el.switchMenu.hidden) { closeMenu(); el.switchBtn.focus(); }
  });
  // Klicks im iframe erreichen das äußere document nicht → Menü beim
  // Fokuswechsel ins iframe ebenfalls schließen.
  window.addEventListener('blur', () => setTimeout(() => { if (document.activeElement === el.frame) closeMenu(); }, 0));

  // ---------------- Theme ----------------
  function effectiveTheme() {
    const set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set('theme', next);
  }));

  // ---------------- Start ----------------
  renderLanding();
  window.addEventListener('hashchange', route);
  // ---------------- Frische Daten nach längerer Pause (11.11.2026) ----------------
  //  Der Daten-Cache hält die ganze Sitzung. Bleibt der Tab bzw. die installierte
  //  App offen (Handy: App am nächsten Tag wieder nach vorn geholt), stand sonst
  //  der alte Stand da, bis man neu lud. War die Seite ≥ 30 Minuten im Hintergrund,
  //  wird der Cache geleert und die aktuelle Seite neu aufgebaut.
  (function freshOnReturn() {
    let hiddenAt = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (hiddenAt && Date.now() - hiddenAt >= 30 * 60000) { MFHFB.data.clear(); route(); }
      hiddenAt = 0;
    });
  })();
  // ---------------- „📲 Installieren“ ----------------
  //  Chrome/Edge/Android: eigener Installations-Dialog (beforeinstallprompt).
  //  iPhone/iPad (Safari kann das nicht per Knopf): Anleitung „Teilen →
  //  Zum Home-Bildschirm“. Als App geöffnet → Knopf bleibt versteckt.
  (function install() {
    const btns = [...document.querySelectorAll('[data-install]')];
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (standalone || !btns.length) return;
    let deferred = null;
    const show = on => btns.forEach(b => { b.hidden = !on; });
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; show(true); });
    window.addEventListener('appinstalled', () => { deferred = null; show(false); });
    if (ios) show(true);
    btns.forEach(b => b.addEventListener('click', async () => {
      if (deferred) {
        deferred.prompt();
        try { await deferred.userChoice; } catch (e) { /* egal */ }
        deferred = null; show(false);
        return;
      }
      MFHFB.ui.modal('installHelp', `<div class="dna-modal-box" style="max-width:460px">
        <div class="dna-modal-head"><h2 style="margin:0">📲 MFHFB HQ installieren</h2><button type="button" class="dna-modal-x" data-close aria-label="Schließen">✕</button></div>
        ${ios
          ? '<ol style="line-height:1.8;padding-left:20px;margin:0"><li>In Safari unten auf <b>Teilen</b> <span aria-hidden="true">⬆️</span> tippen</li><li><b>„Zum Home-Bildschirm“</b> wählen</li><li>Oben rechts <b>Hinzufügen</b></li></ol><p class="muted small">Danach startet MFHFB HQ wie eine App — direkt in Deiner zuletzt genutzten Liga.</p>'
          : '<p style="margin:0;line-height:1.6">Im Browser-Menü <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b> wählen (Chrome/Edge: Symbol rechts in der Adressleiste).</p>'}
      </div>`);
    }));
  })();

  // Als App installiert (manifest start_url ?app=1): direkt die zuletzt
  // genutzte Liga öffnen statt der Übersicht.
  if (/[?&]app=1/.test(location.search) && (!location.hash || location.hash === '#/' || location.hash === '#')) {
    const last = byKey(store.get('lastLeague'));
    if (last) history.replaceState(null, '', '#/' + last.key);
  }
  // Link von einer alten Liga-Seite (?neu=1#/tthq/livedraft): für diese Liga
  // direkt die neue Version zeigen (wie Klick auf „✨ Neue Version“).
  if (/[?&]neu=1/.test(location.search)) {
    const l = byKey((location.hash.match(/^#\/([^/?]+)/) || [])[1]);
    if (l && l.nativePreview) store.set(l.key + ':native', '1');
    history.replaceState(null, '', location.pathname + location.hash);
  }
  route();
})();
