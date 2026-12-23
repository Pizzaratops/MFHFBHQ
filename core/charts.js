// ============================================================
//  MFHFB HQ — gemeinsame SVG-Diagramme
// ============================================================
//  bump(): Rangverlauf (Rolling Rankings, Liga-Historie) mit Hover/Auswahl.
//  radar(): Spinnennetz für 1–3 Profile auf einer 0..1-Skala je Achse
//  (Perzentile, umgerechnete Ränge …). Farben über die CVD-sichere
//  Auswahl-Palette (.sel-1/.sel-2/.sel-3 in app.css), Stil = .rd-*
//  (wie Player DNA / College Scouting).
//
//  MFHFB.charts.radar({
//    axes:   [{ label }],
//    series: [{ name, vals: [0..1 | null, …], tips: ['…', …] }],   // max. 3
//    size:   300 (optional), label: 'Aria-Label'
//  })
// ============================================================

window.MFHFB = window.MFHFB || {};

MFHFB.charts = (function () {
  const SEL = ['sel-1', 'sel-2', 'sel-3'];

  function wrapLabel(txt, co) {
    if (Math.abs(co) <= 0.5 || txt.length <= 11) return [txt];
    const cuts = [...txt.matchAll(/[\/ -]/g)].map(m => m.index);
    if (!cuts.length) return [txt];
    const cut = cuts.sort((p, q) => Math.abs(p - txt.length / 2) - Math.abs(q - txt.length / 2))[0];
    return [txt.slice(0, cut + (txt[cut] === ' ' ? 0 : 1)).trim(), txt.slice(cut + 1).trim()];
  }

  // NBA-9-Cat-Radare einheitlich anordnen (Beyaz, 13.10.2026), im Uhrzeigersinn ab oben:
  // STL oben · rechts PTS, AST, 3PM · unten rechts FT% · unten links FG% · links REB, BLK, TO.
  // Greift automatisch, wenn die Achsen die 9 Kategorien sind (Label-Anfang zählt,
  // „TO CTRL“ = TO, „PTS 87“ = PTS); andere Radare (NFL usw.) bleiben unverändert.
  const NBA_ORDER = ['STL', 'PTS', 'AST', '3PM', 'FT%', 'FG%', 'REB', 'BLK', 'TO'];
  function nbaOrder(axes, series) {
    const keyOf = l => { const t = String(l || '').toUpperCase().trim().split(/\s+/)[0]; return t === 'TOV' ? 'TO' : t; };
    const ks = axes.map(a => keyOf(a.label));
    if (ks.filter(k => NBA_ORDER.includes(k)).length < 8 || new Set(ks).size !== ks.length) return { axes, series };
    const rank = k => { const i = NBA_ORDER.indexOf(k); return i < 0 ? 99 : i; };
    const perm = ks.map((k, i) => i).sort((x, y) => rank(ks[x]) - rank(ks[y]) || x - y);
    const re = arr => (Array.isArray(arr) ? perm.map(i => arr[i]) : arr);
    return { axes: perm.map(i => axes[i]), series: series.map(sr => ({ ...sr, vals: re(sr.vals), tips: re(sr.tips) })) };
  }

  function radar(opts) {
    const o = nbaOrder(opts.axes, opts.series);
    const { size = 300, label = 'Radar' } = opts;
    const axes = o.axes, series = o.series;
    const e = MFHFB.ui.esc;
    const n = axes.length, cx = size / 2, cy = size / 2, R = size * 0.375;
    const ang = i => -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const pt = (i, f) => [cx + Math.cos(ang(i)) * R * f, cy + Math.sin(ang(i)) * R * f];
    const f1 = v => v.toFixed(1);
    const rings = [0.25, 0.5, 0.75, 1].map(f => `<polygon class="rd-ring" points="${axes.map((_, i) => pt(i, f).map(f1).join(',')).join(' ')}"/>`).join('');
    const lines = axes.map((_, i) => { const [x, y] = pt(i, 1); return `<line class="rd-axis" x1="${cx}" y1="${cy}" x2="${f1(x)}" y2="${f1(y)}"/>`; }).join('');
    const labels = axes.map((ax, i) => {
      const [x, y] = pt(i, 1.2); const co = Math.cos(ang(i));
      const anchor = Math.abs(co) < 0.2 ? 'middle' : co > 0 ? 'start' : 'end';
      const parts = wrapLabel(ax.label, co);
      const y0 = y + 4 - (parts.length - 1) * 7;
      return `<text class="rd-label" x="${f1(x)}" y="${f1(y0)}" text-anchor="${anchor}">${parts.map((l, k) => `<tspan x="${f1(x)}" dy="${k ? 14 : 0}">${e(l)}</tspan>`).join('')}</text>`;
    }).join('');
    const multi = series.length > 1;
    // Erste Serie zuletzt zeichnen (liegt oben)
    const polys = series.map((s, k) => ({ s, k })).reverse().map(({ s, k }) => {
      const pts = axes.map((_, i) => pt(i, Math.max(0, Math.min(1, s.vals[i] == null ? 0 : s.vals[i]))));
      const dots = axes.map((_, i) => s.vals[i] == null ? '' :
        `<circle class="rd-pt" cx="${f1(pts[i][0])}" cy="${f1(pts[i][1])}" r="4.5"><title>${e((s.tips && s.tips[i]) || s.name)}</title></circle>`).join('');
      return `<g class="rd-series ${SEL[k]}${multi ? ' multi' : ''}"><polygon points="${pts.map(p => p.map(f1).join(',')).join(' ')}"/>${dots}</g>`;
    }).join('');
    const pad = Math.round(size * 0.22);
    return `<svg class="rd" viewBox="${-pad} -14 ${size + 2 * pad} ${size + 28}" role="img" aria-label="${e(label)}">${rings}${lines}${polys}${labels}</svg>`;
  }

  // Legende als Chips (gleiche Klassen wie Player DNA)
  function chips(names) {
    const e = MFHFB.ui.esc;
    return `<div class="dna-chips">${names.map((nm, i) => `<span class="dna-chip ${SEL[i]}"><i></i>${e(nm)}</span>`).join('')}</div>`;
  }

  // ---------- Bump-Chart (Rangverlauf) ----------
  //  bump({ cols: ['W1', …], rows: [{ id, name, emoji, ranks: [r|null …], tips: ['…' …] }],
  //         sel: [id …] (max. 3, farbig), width, maxRank, label })
  //  Lücken (null) unterbrechen die Linie. Beschriftung am ersten und
  //  letzten vorhandenen Punkt; schmal (<640px) links nur Ränge.
  //  fx (optional): Effekte über den Linien, z. B. für große Sprünge
  //    [{ id, kind: 'rocket'|'chute'|'hot', i: Ziel-Spalte, from: Start-Spalte, badge, tip }]
  //    rocket = 🚀 mit Kondensstreifen, chute = 🪂 mit Abwärtsspur, hot = 🔥-Glut-Spur
  //  fit: feste Höhe mit Rang-Achse statt einer Zeile je Rang. Für einzelne Spieler aus langen Listen
  //    (Rang 150 war sonst 4.500 Pixel hoch). Schmal stehen die Namen nicht im Bild, dafür chips() darüber.
  function bump({ cols, rows, sel = [], width = 900, maxRank, label = 'Rangverlauf', fx = [], fit = false }) {
    const e = MFHFB.ui.esc;
    const n = maxRank || Math.max(1, ...rows.flatMap(r => r.ranks.filter(x => x != null)));
    const W = cols.length;
    const narrow = width < 640;
    const rowH = narrow ? 28 : 30;
    const padL = fit ? 58 : narrow ? 34 : 232, padR = fit && narrow ? 26 : narrow ? 150 : 232, bottom = fit && narrow ? 36 : 8; // unten rechts liegt der Vollbild-Knopf
    const innerW = Math.max(40, width - padL - padR);
    const two = fit && W > 1 && innerW / (W - 1) < 76 && cols.some(c => String(c).includes(' ')), top = two ? 44 : 30; // enge Spalten: Beschriftung zweizeilig
    const seen = rows.flatMap(r => r.ranks.filter(v => v != null)), plot = narrow ? 260 : 320;
    const air = Math.max(2, Math.round((Math.max(...seen) - Math.min(...seen)) * 0.07)), lo = Math.max(1, Math.min(...seen) - air), hi = Math.max(...seen) + air;
    const height = top + (fit ? plot : n * rowH) + bottom;
    const x = i => (W === 1 ? padL + innerW / 2 : padL + (i * innerW) / (W - 1));
    const y = fit ? r => top + ((r - lo) / (hi - lo)) * plot : r => top + (r - 1) * rowH + rowH / 2;
    // Namen am rechten Rand auseinanderschieben, wenn zwei Spieler dicht beieinander enden
    const push = {};
    if (fit && !narrow) {
      const ends = rows.map(r => { const i = r.ranks.map((v, k) => (v == null ? -1 : k)).filter(k => k >= 0).pop(); return i === W - 1 ? { id: r.id, y: y(r.ranks[i]) } : null; }).filter(Boolean).sort((a, b) => a.y - b.y);
      ends.forEach((p, k) => { push[p.id] = k ? Math.max(p.y, push[ends[k - 1].id] + 17) : p.y; });
    }
    const maxLen = narrow ? 13 : 21;
    const short = name => (name.length > maxLen ? name.slice(0, maxLen - 1).trimEnd() + '…' : name);
    const selIdx = id => sel.indexOf(id);
    const f1 = v => v.toFixed(1);

    const path = r => {
      let d = '', prev = null;
      r.ranks.forEach((rk, i) => {
        if (rk == null) { prev = null; return; }
        const p = [x(i), y(rk)];
        if (!prev) d += `M${f1(p[0])},${f1(p[1])}`;
        else { const mx = (prev[0] + p[0]) / 2; d += ` C${f1(mx)},${f1(prev[1])} ${f1(mx)},${f1(p[1])} ${f1(p[0])},${f1(p[1])}`; }
        prev = p;
      });
      return d;
    };
    const ordered = rows.slice().sort((a, b) => (selIdx(a.id) > -1) - (selIdx(b.id) > -1)); // Ausgewählte zuletzt = oben
    const lines = ordered.map(r => {
      const k = selIdx(r.id);
      const pts = r.ranks.map((rk, i) => rk == null ? '' : `<circle class="bump-pt" cx="${f1(x(i))}" cy="${f1(y(rk))}" r="${k > -1 ? 5 : 3.5}"/>
          <circle class="bump-hit" cx="${f1(x(i))}" cy="${f1(y(rk))}" r="12" data-team="${e(r.id)}" data-tip="${e((r.tips && r.tips[i]) || '')}"/>`).join('');
      return `<g class="bump-line${k > -1 ? ' ' + SEL[k] : ''}" data-team="${e(r.id)}"><path d="${path(r)}"/>${pts}</g>`;
    }).join('');
    const lbl = (r, side) => {
      const idxs = r.ranks.map((rk, i) => (rk == null ? -1 : i)).filter(i => i >= 0);
      if (!idxs.length) return '';
      const i = side === 'l' ? idxs[0] : idxs[idxs.length - 1];
      const rk = r.ranks[i], k = selIdx(r.id);
      // Nur an den Rändern beschriften; Linien, die mittendrin enden, bekommen ein kurzes Label am Punkt
      const edge = side === 'l' ? i === 0 : i === W - 1;
      if ((!edge && side === 'l') || (fit && (narrow || side === 'l'))) return '';
      const tx = edge ? (side === 'l' ? padL - 14 : x(W - 1) + 14) : x(i) + 9;
      const dot = k > -1 ? `<tspan class="bump-dot ${SEL[k]}">● </tspan>` : '';
      if (!edge) return `<text class="bump-label end${k > -1 ? ' on' : ''}" x="${f1(tx)}" y="${y(rk) + 4}" text-anchor="start" data-team="${e(r.id)}">${e(r.emoji || '')}${narrow ? '' : ' ' + e(short(r.name))}</text>`;
      if (side === 'l' && narrow) return `<text class="bump-label${k > -1 ? ' on' : ''}" x="${tx}" y="${y(rk) + 4}" text-anchor="end" data-team="${e(r.id)}">${rk}</text>`;
      return `<text class="bump-label${k > -1 ? ' on' : ''}" x="${f1(tx)}" y="${(push[r.id] || y(rk)) + 4}" text-anchor="${side === 'l' ? 'end' : 'start'}" data-team="${e(r.id)}">${side === 'l' ? `${rk}. ` : dot}${r.emoji ? e(r.emoji) + ' ' : ''}${e(short(r.name))}${side === 'l' && k > -1 ? ` <tspan class="bump-dot ${SEL[k]}">●</tspan>` : ''}</text>`;
    };
    const step = [1, 2, 5, 10, 20, 25, 50, 100].find(s => (hi - lo) / s <= 6) || 200, ticks = [lo];
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) if (v - lo >= step / 2) ticks.push(v);
    const axis = !fit ? '' : ticks.map(v => `<line class="lc-grid" x1="${padL - 16}" x2="${width - padR + 10}" y1="${f1(y(v))}" y2="${f1(y(v))}"/><text class="lc-tick" x="${padL - 22}" y="${f1(y(v) + 4)}" text-anchor="end">#${v}</text>`).join('');
    // ---------- Effekte (Raketen, Fallschirme, heißer Lauf) ----------
    const byId = {}; rows.forEach(r => { byId[r.id] = r; });
    const seg = (r, a, b) => path({ ranks: r.ranks.map((rk, i) => (i >= a && i <= b ? rk : null)) });
    const emo = narrow ? 15 : 19;
    const fxSvg = fx.map((f, n) => {
      const r = byId[f.id];
      if (!r || r.ranks[f.i] == null || r.ranks[f.from] == null) return '';
      const x0 = x(f.from), y0 = y(r.ranks[f.from]), x1 = x(f.i), y1 = y(r.ranks[f.i]);
      const d = seg(r, f.from, f.i);
      const tip = e(f.tip || '');
      const badge = f.badge ? `<text class="fx-badge fx-${f.kind}" x="${f1(x1 - 6)}" y="${f1(y1 - emo * 0.62)}" text-anchor="end">${e(f.badge)}</text>` : '';
      const delay = `animation-delay:${(0.15 + n * 0.12).toFixed(2)}s`;
      if (f.kind === 'hot') {
        // Heißester Lauf: Glutspur über die ganze Serie + große Hero-Rakete am Ende
        const r2 = r.ranks[f.i - 1] != null ? y(r.ranks[f.i - 1]) : y0, xp = x(f.i - 1);
        const ang = Math.atan2(y1 - r2, x1 - xp) * 180 / Math.PI + 45;
        const big = Math.round(emo * 1.55);
        return `<g class="fx fx-hotrun" data-team="${e(f.id)}"><path class="fx-hot-glow" d="${d}"/><path class="fx-hot-draw" pathLength="100" d="${d}"/><path class="fx-hot" d="${d}"/>
          ${f.badge ? `<text class="fx-badge fx-hotb" x="${f1(x1 - big * 0.55)}" y="${f1(y1 - big * 0.6)}" text-anchor="end">${e(f.badge)}</text>` : ''}
          <g transform="translate(${f1(x1)},${f1(y1)})"><g class="fx-fly fx-hero" style="--dx:${f1(xp - x1)}px;--dy:${f1(r2 - y1)}px"><g transform="rotate(${f1(ang)})">
          <text class="fx-emoji fx-wiggle" y="${f1(big * 0.35)}" font-size="${big}" text-anchor="middle" data-team="${e(f.id)}" data-tip="${tip}">🚀</text></g></g></g></g>`;
      }
      if (f.kind === 'chute') {
        return `<g class="fx fx-chute-g" data-team="${e(f.id)}"><path class="fx-drop" d="${d}"/>${badge}
          <g transform="translate(${f1(x1)},${f1(y1)})"><g class="fx-fall" style="--dy:${f1(y0 - y1)}px;${delay}"><g class="fx-sway">
          <text class="fx-emoji" y="${f1(emo * 0.35)}" font-size="${emo}" text-anchor="middle" data-team="${e(f.id)}" data-tip="${tip}">🪂</text></g></g></g></g>`;
      }
      // 🚀 zeigt im Glyph nach rechts oben (−45°) → auf die Flugrichtung (Sehne) drehen
      const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 45;
      return `<g class="fx fx-rocket-g" data-team="${e(f.id)}"><path class="fx-trail-glow" pathLength="100" d="${d}" style="${delay}"/><path class="fx-trail" d="${d}"/>${badge}
        <g transform="translate(${f1(x1)},${f1(y1)})"><g class="fx-fly" style="--dx:${f1(x0 - x1)}px;--dy:${f1(y0 - y1)}px;${delay}"><g transform="rotate(${f1(ang)})">
        <text class="fx-emoji fx-wiggle" y="${f1(emo * 0.35)}" font-size="${emo}" text-anchor="middle" data-team="${e(f.id)}" data-tip="${tip}">🚀</text></g></g></g></g>`;
    }).join('');

    const tight = W > 1 && innerW / (W - 1) < 38; // eng: Jahreszahlen kürzen (2019 → '19)
    const colLabel = (c, i) => (!tight ? c : /^\d{4}$/.test(c) ? "'" + c.slice(2) : i > 0 && /^W\d+$/.test(c) ? c.slice(1) : c); // eng: W1 2 3 …
    // „Start 25/26“ in schmalen Spalten zweizeilig; wird es noch enger, nur jede zweite (dritte …) Spalte, die letzte immer
    const every = fit && W > 1 ? Math.ceil((two ? 36 : 22) / (innerW / (W - 1))) : 1;
    const head = (c, i) => { const t = String(c), at = t.indexOf(' '); return !two || at < 0 ? e(colLabel(c, i)) : `<tspan x="${f1(x(i))}" dy="-13">${e(t.slice(0, at))}</tspan><tspan x="${f1(x(i))}" dy="13">${e(t.slice(at + 1))}</tspan>`; };
    const grid = cols.map((c, i) => `<line class="bump-grid" x1="${x(i)}" x2="${x(i)}" y1="${top - 6}" y2="${height - bottom}"/>
      ${(W - 1 - i) % every ? '' : `<text class="bump-week" x="${x(i)}" y="${top - 12}" text-anchor="middle">${head(c, i)}</text>`}`).join('');
    return `<svg class="bump" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${e(label)}">
      ${axis}${grid}${lines}${fxSvg ? `<g class="bump-fx">${fxSvg}</g>` : ''}${rows.map(r => lbl(r, 'l')).join('')}${rows.map(r => lbl(r, 'r')).join('')}</svg>`;
  }

  // Hover-Tooltip + Hervorheben + Klick (onPick(id)) für ein gezeichnetes Bump-Chart.
  //  Handy: Chrome meldet nach dem Antippen sofort mouseleave. Der Tooltip bleibt dort
  //  deshalb stehen, bis woanders hingetippt wird.
  function bumpInteract(wrap, tip, onPick) {
    let touch = false;
    const clear = () => {
      if (tip) tip.hidden = true;
      const svg = wrap.querySelector('svg');
      if (svg) { svg.classList.remove('hovering'); svg.querySelectorAll('.hot').forEach(g => g.classList.remove('hot')); }
    };
    wrap.addEventListener('pointerover', ev => { touch = ev.pointerType === 'touch'; });
    wrap.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'touch') document.addEventListener('pointerdown', x => { if (!wrap.contains(x.target)) clear(); }, { once: true, capture: true });
    });
    wrap.addEventListener('mouseover', ev => {
      const hit = ev.target.closest('[data-team]');
      const svg = wrap.querySelector('svg');
      if (!svg) return;
      svg.classList.toggle('hovering', !!hit);
      svg.querySelectorAll('.bump-line, .fx').forEach(g => g.classList.toggle('hot', !!hit && g.dataset.team === hit.dataset.team));
      if (hit && hit.dataset.tip && tip) {
        tip.textContent = hit.dataset.tip;
        tip.hidden = false;
        const r = wrap.getBoundingClientRect(), p = hit.getBoundingClientRect(), k = r.width / (wrap.offsetWidth || r.width) || 1; // k = Zoom im Vollbild
        const W = r.width / k, half = tip.offsetWidth / 2 + 4, x = (p.left - r.left + p.width / 2) / k;
        tip.style.left = (2 * half >= W ? W / 2 : Math.min(W - half, Math.max(half, x))) + 'px'; // ganz im Bild halten
        tip.style.top = ((p.top - r.top) / k - 8) + 'px';
      } else if (tip) tip.hidden = true;
    });
    wrap.addEventListener('mouseleave', () => { if (!touch) clear(); });
    wrap.addEventListener('click', ev => { const hit = ev.target.closest('[data-team]'); if (hit && onPick) onPick(hit.dataset.team); });
  }

  // Zeichnet in echter Containerbreite und bei Größenänderung neu. wrap._draw(breite?)
  //  nutzt das Vollbild (core/share.js) zum Einpassen; dort ist es allein zuständig.
  function responsive(wrap, draw) {
    const run = w => { if (wrap.isConnected) wrap.innerHTML = draw(Math.max(320, Math.round(typeof w === 'number' ? w : wrap.clientWidth))); };
    run();
    wrap._draw = run;
    let t;
    const onResize = () => { if (!wrap.isConnected) { window.removeEventListener('resize', onResize); return; } if (wrap.closest('.fs-on')) return; clearTimeout(t); t = setTimeout(run, 120); };
    window.addEventListener('resize', onResize);
    return run;
  }

  return { radar, chips, bump, bumpInteract, responsive, SEL };
})();

// ---------- Modal (Erklär-Fenster, wie der Player-DNA-Glossar) ----------
//  MFHFB.ui.modal(id, html, { focus: 'elementId', onClick(ev, close) })
//  Schließen per ✕ ([data-close]), Klick daneben oder Escape.
MFHFB.ui = MFHFB.ui || {};
MFHFB.ui.modal = function (id, html, opts = {}) {
  let m = document.getElementById(id);
  const close = () => { m.classList.remove('open'); document.body.style.overflow = ''; };
  if (!m) {
    m = document.createElement('div');
    m.id = id; m.className = 'dna-modal';
    document.body.appendChild(m);
    m.addEventListener('click', ev => {
      if (ev.target === m || ev.target.closest('[data-close]')) { close(); return; }
      if (m._onClick) m._onClick(ev, close);
    });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && m.classList.contains('open')) close(); });
  }
  m._onClick = opts.onClick || null;
  m.innerHTML = html;
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (opts.focus) setTimeout(() => { const el = document.getElementById(opts.focus); if (el) el.scrollIntoView({ block: 'center' }); }, 30);
  else m.scrollTop = 0;
  const x = m.querySelector('[data-close]'); if (x) x.focus({ preventScroll: true });
  return close;
};
