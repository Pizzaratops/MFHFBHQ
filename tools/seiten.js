// ============================================================
//  Seite: ☰ Alle Seiten — das ganze Menü, kurz erklärt
// ============================================================
//  #/<liga>/seiten   (in jeder Liga, nicht als eigener Menüpunkt, sondern hinter ☰)
//
//  Oben die häufigsten Fragen mit der passenden Seite, für alle, die neu in der Liga sind.
//  Darunter jede Seite mit einem Satz, gruppiert wie im Menü. Texte und Reihenfolge: core/menu.js.
//  Am Handy sind die Gruppen zugeklappt und zeigen nur, was drinsteckt. Gruppen mit einer Seite sind direkt der Link.
// ============================================================

(function () {
  function render({ league, href, ui }) {
    const e = ui.esc, groups = MFHFB.pages.forLeague(league), pages = groups.flatMap(g => g.pages), start = MFHFB.menu.start(pages);
    const row = p => `<a class="sm-row" href="${href(p.id)}"><span class="nav-icon" aria-hidden="true">${p.icon || ''}</span><span><b>${e(p.label)}</b>${p.info ? `<small>${e(p.info)}</small>` : ''}</span></a>`;
    const rows = g => { let last = ''; return g.pages.map(p => { const cut = p.part && p.part !== last ? `<div class="nav-part">${e(p.part)}</div>` : ''; last = p.part; return cut + row(p); }).join(''); };
    return `
      <div class="page-head">
        <h1 class="page-title display">☰ Alle Seiten</h1>
        <div class="page-sub">${e(league.name)} · ${pages.length} Seiten, kurz erklärt</div>
      </div>
      ${start.length ? `<h2 class="group-title">👋 Neu hier? Fang damit an</h2>
      <div class="sm-start">${start.map(({ ask, page }) => `<a class="card sm-ask" href="${href(page.id)}"><b>${e(ask)}</b><small>${page.icon || ''} ${e(page.label)}</small></a>`).join('')}</div>` : ''}
      <div class="sm-grid">${groups.map(g => (g.pages.length === 1 ? `<div class="card sm-group sm-one">${rows(g)}</div>`
        : `<details class="card sm-group"><summary><span class="nav-icon" aria-hidden="true">${g.icon}</span><span><b>${e(g.label)}</b><small>${e(g.pages.map(p => p.label).join(' · '))}</small></span></summary>${rows(g)}</details>`)).join('')}</div>
      ${league.legacyUrl && league.mode === 'native' ? '<p class="small muted">Die <button type="button" class="credits-link" data-old>alte Seite der Liga</button> gibt es noch als Archiv, die Daten dort werden nicht mehr aktualisiert.</p>' : ''}`;
  }

  function mount(root, ctx) {
    if (window.matchMedia('(min-width: 761px)').matches) root.querySelectorAll('.sm-group').forEach(d => { d.open = true; });
    const old = root.querySelector('[data-old]');
    if (old) old.addEventListener('click', () => { ctx.store.set('native', '0'); location.hash = '#/' + ctx.league.key; });
  }

  MFHFB.pages.register({ id: 'seiten', nav: false, always: true, section: 'home', label: 'Alle Seiten', icon: '☰', data: [], title: () => 'Alle Seiten', render, mount });
})();
