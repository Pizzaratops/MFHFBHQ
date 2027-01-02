// ============================================================
//  Teamakten — Oberfläche (Inhalte in data.js)
// ============================================================
//  Adresse: #/<team>, z. B. #/bears. Filter „Gilt es 2026?“ je Aussage.
//  Tabellen mit Klasse .table sortiert core/table-sort.js.
// ============================================================

(function () {
  const D = MFHFB.teamakten, main = document.getElementById('main');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // [[Begriff]] und [[Begriff|Text]] → Begriff mit Erklärung
  const rich = s => esc(s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, key, label) => D.terms[key]
    ? `<span class="ta-tip" tabindex="0" data-tip="${esc(D.terms[key])}">${label || key}</span>` : (label || key));
  const GILT = { ja: ['✓', 'Ja'], teils: ['≈', 'Zum Teil'], nein: ['✕', 'Nein'], offen: ['?', 'Offen'] };
  const S = { team: D.teams[0].key, gilt: 'alle' };

  const badge = g => `<span class="ta-gilt ${g}"><i aria-hidden="true">${GILT[g][0]}</i>${GILT[g][1]}</span>`;
  const pct = rank => ((32 - rank) / 31 * 100).toFixed(1);

  function tabs() {
    return `<nav class="ta-tabs" aria-label="Team wählen">${D.teams.map(t =>
      `<a href="#/${t.key}"${t.key === S.team ? ' aria-current="page"' : ''} style="--c:${t.c};--cd:${t.cDark}"><i aria-hidden="true"></i>${esc(t.nick)}</a>`).join('')}</nav>`;
  }

  function claims(t) {
    const count = g => t.claims.filter(c => c.gilt === g).length;
    const chip = (key, label, n) => `<button type="button" data-gilt="${key}" aria-pressed="${S.gilt === key}">${label} <b>${n}</b></button>`;
    const list = t.claims.filter(c => S.gilt === 'alle' || c.gilt === S.gilt);
    return `<section class="ta-sec">
      <h2 class="display">Im Sommer gesagt, im Winter geprüft</h2>
      <p class="ta-sub">Was Bootleg Football vor der Saison über die ${esc(t.nick)} gesagt hat, ob es ${D.season} gilt und was daraus folgt.${t.video ? ` <a href="${esc(t.video)}" target="_blank" rel="noopener">Zur Folge</a>` : ''}</p>
      <div class="ta-chips" role="group" aria-label="Aussagen filtern">${chip('alle', 'Alle', t.claims.length)}${Object.keys(GILT).filter(count).map(g => chip(g, GILT[g][1], count(g))).join('')}</div>
      <table class="table ta-claims">
        <thead><tr><th scope="col">Aussage vor der Saison</th><th scope="col">Gilt ${D.season}?</th><th scope="col">Stand ${esc(D.stand)}</th><th scope="col">Was daraus folgt</th></tr></thead>
        <tbody>${list.map(c => `<tr>
          <td class="say">${rich(c.say)}</td>
          <td class="gilt" data-sort-value="${Object.keys(GILT).indexOf(c.gilt) + 1}">${badge(c.gilt)}</td>
          <td data-label="Stand ${esc(D.stand)}">${rich(c.now)}</td>
          <td data-label="Was daraus folgt">${rich(c.so)}</td></tr>`).join('')}</tbody>
      </table>
    </section>`;
  }

  function ranks(t) {
    const rows = t.ranks.map((r, i) => {
      const [name, help] = D.metrics[i], [r0, v0, r1, v1] = r, diff = r0 - r1;
      const a = pct(r0), b = pct(r1), word = diff > 0 ? `${diff} Plätze besser` : diff < 0 ? `${-diff} Plätze schlechter` : 'gleich';
      const tip = `${name}: 2025 Rang ${r0} (${v0}), ${D.season} Rang ${r1} (${v1}), ${word}. ${help}.`;
      return `<tr>
        <th scope="row"><span class="ta-tip" tabindex="0" data-tip="${esc(help)}.">${esc(name)}</span></th>
        <td class="bar" data-sort-value="${r1}"><span class="ta-track" data-tip="${esc(tip)}" aria-hidden="true">
          <i class="line" style="left:${Math.min(a, b)}%;width:${Math.abs(a - b).toFixed(1)}%"></i><i class="dot old" style="left:${a}%"></i><i class="dot new" style="left:${b}%"></i></span></td>
        <td class="num" data-sort-value="${r0}">${r0}<small>${esc(v0)}</small></td>
        <td class="num now" data-sort-value="${r1}">${r1}<small>${esc(v1)}</small></td>
        <td class="num diff" data-sort-value="${diff}"><span class="${diff > 0 ? 'up' : diff < 0 ? 'down' : ''}">${diff > 0 ? '▲ ' + diff : diff < 0 ? '▼ ' + -diff : '±0'}</span></td></tr>`;
    }).join('');
    return `<section class="ta-sec">
      <h2 class="display">Was sich seit 2025 verschoben hat</h2>
      <p class="ta-sub">Platz unter den 32 NFL-Teams. Je weiter rechts, desto besser. Ein Tipp auf einen Spaltenkopf sortiert.</p>
      <p class="ta-legend" aria-hidden="true"><span><i class="dot old"></i>Saison 2025</span><span><i class="dot new"></i>${D.season} bis ${esc(D.stand)}</span></p>
      <table class="table ta-ranks">
        <thead><tr><th scope="col">Bereich</th><th scope="col" class="bar"><span class="axis"><span>32.</span><span>Platz</span><span>1.</span></span></th><th scope="col" class="num">2025</th><th scope="col" class="num">${D.season}</th><th scope="col" class="num diff">Plätze</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>`;
  }

  function habits() {
    return `<section class="ta-sec">
      <h2 class="display">Welche Gewohnheiten halten wirklich?</h2>
      <p class="ta-sub">Was ein Team in den geraden Wochen macht, müsste sich in den ungeraden wiederholen, sonst war es Zufall. Gerechnet mit 288 Team-Saisons seit 2018.</p>
      <table class="table ta-habits">
        <thead><tr><th scope="col">Gewohnheit</th><th scope="col"><span class="ta-tip" tabindex="0" data-tip="Korrelation r zwischen geraden und ungeraden Wochen. 1 heißt: wiederholt sich genau. 0 heißt: reiner Zufall.">Wiederholt sich</span></th><th scope="col">Urteil</th></tr></thead>
        <tbody>${D.habits.map(([n, r, w]) => `<tr><th scope="row">${esc(n)}</th>
          <td class="val" data-sort-value="${r}"><span class="ta-bar"><i style="width:${r * 100}%"></i></span><b>${r.toFixed(2).replace('.', ',')}</b></td><td class="w">${esc(w)}</td></tr>`).join('')}</tbody>
      </table>
      <div class="ta-gen two">${D.general.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${rich(p)}</p></div>`).join('')}</div>
    </section>`;
  }

  function game(t) {
    const g = (D.games || []).find(x => x.teams.includes(t.key));
    if (!g) return '';
    return `<section class="ta-sec ta-game">
      <h2 class="display">${esc(g.title)}</h2>
      <p class="ta-sub">${esc(g.when)}. ${esc(g.tip)}.</p>
      <div class="ta-gen">${g.points.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${rich(p)}</p></div>`).join('')}</div>
    </section>`;
  }

  function render() {
    const t = D.teams.find(x => x.key === S.team) || D.teams[0];
    document.title = `${t.nick} · Teamakten · MFHFB HQ`;
    main.style.setProperty('--c', t.c); main.style.setProperty('--cd', t.cDark);
    main.innerHTML = `${tabs()}
      <header class="ta-hero">
        <h1 class="display">${esc(t.name)}</h1>
        <p class="ta-lead">${esc(t.lead)}</p>
        <p class="ta-meta">${esc(t.record)} nach ${esc(D.stand)} (2025: ${esc(t.record25)}) · Coach ${esc(t.coach)} · Stand ${esc(D.updated)}</p>
      </header>
      <div class="ta-keys">${t.keys.map(([h, p]) => `<div><h2>${esc(h)}</h2><p>${rich(p)}</p></div>`).join('')}</div>
      ${claims(t)}${ranks(t)}${game(t)}${habits()}
      <section class="ta-sec ta-src"><h2 class="display">Quellen</h2><ul>${D.sources.map(([n, p, u, l]) =>
        `<li><b>${esc(n)}:</b> ${esc(p)} ${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>` : ''}</li>`).join('')}</ul></section>`;
  }

  // ---------------- Erklärungen: Maus, Tastatur und Antippen ----------------
  const tip = document.createElement('div');
  tip.className = 'ta-pop'; tip.id = 'ta-pop'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  let on = null;
  function show(el) {
    if (on === el) return;
    hide(); on = el;
    tip.textContent = el.dataset.tip; tip.hidden = false;
    el.setAttribute('aria-describedby', 'ta-pop');
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 12)) + 'px';
    tip.style.top = (r.top - h - 8 > 8 ? r.top - h - 8 : r.bottom + 8) + 'px';
  }
  function hide() { if (on) on.removeAttribute('aria-describedby'); on = null; tip.hidden = true; }
  const target = ev => ev.target.closest && ev.target.closest('[data-tip]');
  document.addEventListener('pointerover', ev => { const el = target(ev); if (el) show(el); else if (on && ev.pointerType === 'mouse') hide(); });
  document.addEventListener('focusin', ev => { const el = target(ev); if (el) show(el); else hide(); });
  document.addEventListener('click', ev => { const el = target(ev); if (el) show(el); else hide(); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') hide(); });
  addEventListener('scroll', hide, { passive: true });

  // ---------------- Bedienung ----------------
  main.addEventListener('click', ev => {
    const b = ev.target.closest('[data-gilt]');
    if (!b) return;
    S.gilt = b.dataset.gilt;
    const t = D.teams.find(x => x.key === S.team), box = b.closest('.ta-sec');
    box.outerHTML = claims(t);
    main.querySelector(`[data-gilt="${S.gilt}"]`).focus();
  });
  document.querySelector('[data-act="theme"]').addEventListener('click', () => {
    const root = document.documentElement, dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('mfhfb:theme', root.dataset.theme); } catch (e) { /* Storage blockiert */ }
  });
  function route() {
    const key = location.hash.replace(/^#\/?/, '').split('/')[0].toLowerCase();
    const t = D.teams.find(x => x.key === key || x.abbr.toLowerCase() === key) || D.teams[0];
    if (t.key !== S.team) S.gilt = 'alle';
    S.team = t.key; hide(); render();
  }
  addEventListener('hashchange', () => { route(); scrollTo(0, 0); });
  route();
})();
