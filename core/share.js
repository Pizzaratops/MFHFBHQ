// ============================================================
//  MFHFB HQ — Vollbild + Teilen als Bild
// ============================================================
//  Jede Seite markiert teilbare Bereiche mit data-share="Titel". Der Hub ruft
//  nach jedem Rendern MFHFB.share.decorate() auf: Tabellen (.table-wrap)
//  bekommen einen Rahmen (.fs-host), jeder äußerste Bereich einen Knopf
//  „⛶ Vollbild“. Das 📸 gibt es erst im Vollbild (Wunsch vom 2.12.2026).
//
//  VOLLBILD (neu gebaut 22.12.2026)
//  - Der Bereich zieht in eine feste Bühne (.fs-stage) um und wird per
//    CSS-zoom eingepasst. Nur die Bühne scrollt; innere Scroll-Boxen werden
//    geöffnet (.fs-free), Tabellenköpfe bleiben oben stehen (.fs-stick).
//  - Leiste oben (.fs-bar): Titel · − · + · ⤢ Ganz / 🔎 Lesbar · 📸 Bild · ✕.
//    Nichts liegt mehr über dem Inhalt.
//  - Automatik: passt alles gut lesbar auf den Schirm → ganz zeigen (am PC auch
//    vergrößert), sonst auf Breite einpassen, aber nie kleiner als MIN_READ.
//  - data-fs-fit="all" am Bereich: Standard „Ganz“ (Diagramme, Turnierbaum).
//  - data-fs-tools: Bedienelemente der Seite, die im Vollbild in die Leiste ziehen.
//  - wrap._draw(breite?) an .bump-wrap: Diagramm wird beim Einpassen neu gezeichnet.
//  - <table data-fs-flip="Team">: Board im Vollbild hochkant (Teams als Zeilen).
//  - Bleibt beim Neu-Rendern derselben Seite offen (Zoom + Position inklusive).
//
//  BILD
//  - Unabhängig von Bildschirm, Drehung, Zoom und Scrollstand: Höhenlimits und
//    Scroll-Boxen fallen im Klon weg, Tabellen bekommen ihre natürliche Breite
//    und das Desktop-Layout. Oben steht der Titel, unten „MFHFB HQ · Liga · Datum“.
//  - Sehr lange Tabellen (> MAX_ROWS): CUT_ROWS Zeilen ab der sichtbaren, mit Hinweis.
//  - Auflösung richtet sich nach der Größe (Speicherlimits der Handys).
//  - Standard = nur Werte (SHARE_STRIP fällt weg); lange drücken bzw. Rechtsklick
//    auf 📸 = mit Erklärungen. data-share-width = feste Bildbreite.
//  - Handy mit Web-Share-API: Teilen-Dialog, sonst Download als PNG.
//  - html2canvas (vendor/, lokal, MIT) kennt color-mix()/color(srgb …) nicht → die
//    berechneten Farben werden im Klon vorher in rgb() umgerechnet.
// ============================================================

window.MFHFB = window.MFHFB || {};

MFHFB.share = (function () {
  let lib = null;
  function loadLib() {
    if (window.html2canvas) return Promise.resolve(window.html2canvas);
    if (lib) return lib;
    lib = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'vendor/html2canvas.min.js';
      s.onload = () => resolve(window.html2canvas);
      s.onerror = () => { lib = null; reject(new Error('html2canvas nicht ladbar')); };
      document.head.appendChild(s);
    });
    return lib;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // ---------- Farben ----------
  // Moderne Farbangaben → rgb()/rgba(): 1-Pixel-Canvas zeichnen und zurücklesen
  //  (der fillStyle-Getter liefert in neuen Browsern wieder „color(srgb …)“).
  const MODERN = /color\(|color-mix|oklab|oklch|lab\(|lch\(/;
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  function toRgb(v) {
    if (!v || !MODERN.test(v)) return null;
    if (cache.has(v)) return cache.get(v);
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = v; cx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
    const out = a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
    cache.set(v, out);
    return out;
  }
  const rgbIn = v => v.replace(/(?:color|oklab|oklch|lab|lch)\([^()]*\)/g, m => toRgb(m) || m); // in Verläufen
  // Genau die Farb-Eigenschaften, die html2canvas liest. Gerechnet wird im Klon selbst
  //  (kein Abgleich mit dem Original über die Reihenfolge – der verrutschte bei ::before/::after).
  const COLOR_PROPS = ['color', 'background-color', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'text-decoration-color', '-webkit-text-stroke-color'];
  function flattenColors(win, clone) {
    [clone, ...clone.querySelectorAll('*')].forEach(d => {
      if (!d.style || d.ownerSVGElement) return; // SVG-Inhalt zeichnet der Browser selbst
      const cs = win.getComputedStyle(d);
      const set = (p, v) => d.style.setProperty(p, v, 'important'); // schlägt auch !important aus dem Stylesheet
      COLOR_PROPS.forEach(p => { const r = toRgb(cs.getPropertyValue(p)); if (r) set(p, r); });
      if (MODERN.test(cs.backgroundImage)) set('background-image', rgbIn(cs.backgroundImage));
      if (MODERN.test(cs.boxShadow)) set('box-shadow', 'none');
      if (MODERN.test(cs.textShadow)) set('text-shadow', 'none');
    });
  }

  // ---------- Gemeinsames ----------
  // Erklärende Elemente, die im „Nur Werte“-Bild wegfallen
  const SHARE_STRIP = '.note:not(.tr-verdict), details, p.muted, .page-sub, .cbb-foot, .kc-more, .share-explain, .rapm-note, .tip-i, .mu-hint';
  const isTable = el => el.matches('.fs-host, .table-wrap');
  const leagueName = l => (l ? l.short || l.name || '' : '');
  // Innere Scroll-Boxen mit Tabelle/Grafik oder abgeschnittener Höhe (Chip-Leisten u. Ä. nicht)
  const scrollers = (el, win = window) => [...el.querySelectorAll('div, section, ul, ol, main, article, pre')].filter(x => {
    const cs = win.getComputedStyle(x);
    if (!/auto|scroll/.test(cs.overflowX + cs.overflowY)) return false;
    return !!x.querySelector('table, svg, canvas') || x.scrollHeight > x.clientHeight + 2;
  });

  // ---------- Bild ----------
  const MAX_ROWS = 60, CUT_ROWS = 50;            // lange Tabellen kürzen
  const MIN_IMG = 380, MAX_TABLE = 1280;         // Bildbreite in CSS-Pixeln
  const IMG_CHART = 1100;                        // Zeichenbreite der Diagramme
  const DESK_WIN = 1200;                         // Fensterbreite des Klons: Tabellen im Desktop-Layout
  const HEAD_FONT = "800 26px 'Barlow Condensed'";
  const SHOT_CSS = `
    .mf-shot, .mf-shot * { animation: none !important; transition: none !important; }
    .mf-shot { position: relative !important; inset: auto !important; zoom: 1 !important; transform: none !important; float: none !important;
      margin: 0 !important; padding: 16px !important; box-sizing: border-box !important;
      min-width: 0 !important; max-width: none !important; height: auto !important; min-height: 0 !important; max-height: none !important; overflow: visible !important; }
    .mf-shot .table-wrap, .mf-shot .fs-free { overflow: visible !important; max-width: none !important; max-height: none !important; }
    .mf-shot.fs-host > .table-wrap { margin-bottom: 0 !important; }
    .mf-shot th, .mf-shot td { position: relative !important; inset: auto !important; }
    .mf-shot .dcell *, .mf-shot .draft-head { max-width: none !important; } .mf-shot .has-gloss { text-decoration: none !important; }
    .mf-shot-head { font: ${HEAD_FONT}, 'Arial Narrow', sans-serif; line-height: 1.1; margin: 0 0 12px; grid-column: 1 / -1; }
    .mf-shot-foot { display: flex; justify-content: space-between; gap: 16px; margin-top: 12px; grid-column: 1 / -1; opacity: .7;
      font: 700 12px 'DM Sans', sans-serif; letter-spacing: .06em; text-transform: uppercase; }
    .mf-shot-head, .mf-shot-foot { width: 0; min-width: 100%; }`;

  // Sehr lange Tabellen: welche Zeilen ins Bild kommen (ab der gerade sichtbaren)
  function rowCuts(el) {
    const cuts = [];
    el.querySelectorAll('table').forEach(t => {
      const rows = [...t.tBodies].flatMap(b => [...b.rows]).filter(r => r.getClientRects().length);
      if (rows.length <= MAX_ROWS) return;
      let s = 0;
      if (FS && FS.el === el) {
        // Scrollstand als Anteil der Bühne, damit der Zoom keine Rolle spielt
        const box = el.getBoundingClientRect(), y = box.top + box.height * (FS.stage.scrollTop / FS.stage.scrollHeight);
        s = rows.findIndex(r => r.getBoundingClientRect().bottom > y);
        s = s < 4 ? 0 : Math.min(s, rows.length - CUT_ROWS);
      }
      const keep = new Set(rows.slice(s, s + CUT_ROWS));
      cuts.push({ drop: new Set(rows.filter(r => !keep.has(r))), from: s + 1, to: s + keep.size, total: rows.length });
    });
    return cuts;
  }

  // Steht der Titel (oder eine eigene Überschrift) schon oben im Bereich?
  const norm = s => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const hasHead = (box, title) => !!box.querySelector('h1, h2, h3, .card-head, .nc-head') || norm(box.textContent).slice(0, 200).includes(norm(title));

  async function capture(el, title, league, opts = {}) {
    const h2c = await loadLib();
    if (document.fonts && document.fonts.load) await Promise.race([document.fonts.load(HEAD_FONT).catch(() => {}), wait(800)]);
    // Diagramme fürs Bild in fester Breite neu zeichnen. Seiten können das selbst übernehmen:
    //  _sharePrep() baut den Bereich um und liefert eine Funktion zum Zurücksetzen.
    let fixedW = +el.dataset.shareWidth || 0, restore = null;
    const draws = [...el.querySelectorAll('.bump-wrap')].filter(w => w._draw);
    if (typeof el._sharePrep === 'function') restore = el._sharePrep();
    else if (draws.length) { draws.forEach(w => w._draw(IMG_CHART)); restore = () => draws.forEach(w => w._draw()); fixedW = fixedW || IMG_CHART + 34; }
    try { return await captureInner(h2c, el, title, league, opts, fixedW); }
    finally { if (restore) restore(); }
  }

  async function captureInner(h2c, el, title, league, opts, fixedW) {
    const body = getComputedStyle(document.body);
    const bg = toRgb(body.backgroundColor) || body.backgroundColor, fg = toRgb(body.color) || body.color;
    const table = isTable(el);
    const cuts = rowCuts(el), drop = new Set(cuts.flatMap(c => [...c.drop]));
    const o = {
      backgroundColor: bg, scale: 2, useCORS: true, logging: false,
      windowWidth: Math.max(document.documentElement.clientWidth, table ? DESK_WIN : 0, fixedW ? fixedW + 80 : 0),
      ignoreElements: n => n.tagName === 'TR' && drop.has(n),
      onclone: (doc, clone) => {
        const win = doc.defaultView;
        const css = doc.createElement('style'); css.textContent = SHOT_CSS; doc.head.appendChild(css);
        // Zurück in den Normalzustand: keine Bühne, kein Zoom, keine Scroll-Boxen
        const stage = clone.closest('.fs-stage'); if (stage) stage.className = '';
        clone.style.zoom = ''; clone.classList.remove('fs-on'); clone.classList.add('mf-shot');
        if (typeof el._shareClone === 'function') el._shareClone(clone, doc);
        clone.querySelectorAll('.share-btn, .no-share, .bump-tip, .fs-btn').forEach(b => b.remove());
        if (!opts.explain) clone.querySelectorAll(SHARE_STRIP).forEach(b => b.remove());
        scrollers(clone, win).forEach(x => x.classList.add('fs-free'));
        // Kopf und Fuß
        const cs = win.getComputedStyle(clone);
        const inRow = /flex/.test(cs.display) && !/column/.test(cs.flexDirection);
        if (inRow) clone.style.flexWrap = 'wrap';
        const add = (cls, first) => {
          const d = doc.createElement('div'); d.className = cls; d.style.color = fg;
          if (inRow) d.style.flex = '0 0 100%';
          clone.insertBefore(d, first ? clone.firstChild : null);
          return d;
        };
        if (title && !hasHead(clone, title)) add('mf-shot-head', true).textContent = title;
        const foot = add('mf-shot-foot');
        const l = doc.createElement('span'), r = doc.createElement('span');
        l.textContent = cuts.map(c => `Zeilen ${c.from}–${c.to} von ${c.total}`).join(' · ');
        r.textContent = ['MFHFB HQ', leagueName(league), new Date().toLocaleDateString('de-DE')].filter(Boolean).join(' · ');
        foot.append(l, r);
        // Breite: Tabellen in natürlicher Breite, Karten wie auf der Seite. Danach so lange
        //  verbreitern, bis nichts mehr übersteht.
        const boxes = [clone, ...clone.querySelectorAll('.table-wrap, .fs-free, .bump-wrap')];
        const over = () => Math.max(0, ...boxes.map(b => (b.clientWidth ? b.scrollWidth - b.clientWidth : 0)));
        let w = fixedW;
        if (!w) {
          if (table) clone.style.width = 'max-content';
          w = Math.max(MIN_IMG, Math.ceil(clone.getBoundingClientRect().width));
          if (table) w = Math.min(MAX_TABLE, w);
        }
        for (let i = 0; i < 4; i++) { clone.style.width = w + 'px'; const d = over(); if (d <= 1) break; w += Math.ceil(d); }
        flattenColors(win, clone);
        // Auflösung: scharf fürs Handy, aber innerhalb der Canvas-Grenzen (iPhone ~16 Mio. Pixel)
        const h = clone.getBoundingClientRect().height;
        const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
        o.scale = Math.min(Math.min(3, Math.max(2, 2400 / w)), Math.sqrt((apple ? 16e6 : 36e6) / (w * h)), 16000 / Math.max(w, h));
      },
    };
    const canvas = await h2c(el, o);
    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    if (!blob) throw new Error('Bild zu groß für diesen Browser');
    return blob;
  }

  const slug = s => String(s || 'mfhfb').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

  async function share(el, title, league, opts) {
    const blob = await capture(el, title, league, opts);
    const name = `${league ? league.key + '-' : ''}${slug(title)}.png`;
    share.last = { blob, name };
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ files: [file], title }); return 'shared'; } catch (e) { if (e && e.name === 'AbortError') return 'aborted'; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return 'downloaded';
  }

  // Kurze Rückmeldung unten, bei gespeicherten Bildern mit Vorschau
  const clearToast = sel => document.querySelectorAll(sel || '.fs-toast').forEach(t => t.remove());
  function toast(msg, blob, cls) {
    clearToast();
    const t = document.createElement('div'); t.className = 'fs-toast' + (cls ? ' ' + cls : ''); t.setAttribute('role', 'status');
    if (blob) {
      const i = new Image(); i.alt = ''; i.src = URL.createObjectURL(blob); t.appendChild(i);
      setTimeout(() => URL.revokeObjectURL(i.src), 6000);
    }
    const s = document.createElement('span'); s.textContent = msg; t.appendChild(s);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4500);
  }

  // 📸-Knopf: Tippen = nur Werte; lange drücken (550 ms) oder Rechtsklick = mit Erklärungen
  function wireShot(b, target) {
    const run = async explain => {
      const { el, league } = target() || {}; if (!el || b.disabled) return;
      b.disabled = true; const old = b.innerHTML; b.innerHTML = '⏳';
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); // ⏳ erst zeigen, dann rechnen
      try { if (await share(el, el.dataset.share, league, { explain }) === 'downloaded') toast('Bild gespeichert (Downloads)', share.last.blob); }
      catch (e) { console.error(e); toast('⚠️ Bild konnte nicht erstellt werden: ' + e.message); }
      b.innerHTML = old; b.disabled = false;
    };
    let timer = null, longDone = false;
    b.addEventListener('pointerdown', () => { longDone = false; timer = setTimeout(() => { longDone = true; run(true); }, 550); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, () => clearTimeout(timer)));
    b.addEventListener('contextmenu', ev => { ev.preventDefault(); clearTimeout(timer); if (!longDone) { longDone = true; run(true); } });
    b.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); if (longDone) { longDone = false; return; } run(false); });
  }

  // ---------- Vollbild ----------
  const MIN_FIT = 0.5;    // bis hierhin verkleinert die Automatik, damit alle Spalten zu sehen sind …
  const MIN_READ = 0.6;   // … reicht das nicht, bleibt es bei dieser Größe und wird seitlich gescrollt
  const MIN_ALL = 0.25;   // kleinster Zoom für „Ganz“
  const MAX_UP = 1.7;     // größter automatischer Zoom (kleine Tabellen am PC)
  let FS = null;          // offenes Vollbild: { el, stage, league, hash, idx, title, mode, z, top, left, native … }
  let bar = null;
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const exitFs = () => { if (!fsEl()) return; try { Promise.resolve((document.exitFullscreen || document.webkitExitFullscreen).call(document)).catch(() => {}); } catch (e) { /* egal */ } };
  const hostsOf = root => [...root.querySelectorAll('.has-fs')];

  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement('div');
    bar.className = 'fs-bar'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Vollbild');
    bar.innerHTML = `<div class="fs-name"></div><div class="fs-extra"></div>
      <button type="button" data-fs="out" title="Kleiner" aria-label="Kleiner">−</button>
      <button type="button" data-fs="in" title="Größer" aria-label="Größer">+</button>
      <button type="button" data-fs="all"></button>
      <button type="button" data-fs="shot" title="Als Bild speichern oder teilen (nur Werte) · lange drücken: mit Erklärungen" aria-label="Als Bild speichern oder teilen">📸<span> Bild</span></button>
      <button type="button" data-fs="close" class="fs-close" title="Vollbild schließen" aria-label="Vollbild schließen">✕</button>`;
    bar.addEventListener('click', ev => {
      const b = ev.target.closest('[data-fs]'); if (!b || !FS) return;
      const a = b.dataset.fs;
      if (a === 'close') closeFull();
      else if (a === 'in' || a === 'out') { FS.mode = 'man'; zoomTo(FS.z * (a === 'in' ? 1.15 : 1 / 1.15)); }
      else if (a === 'all') { FS.mode = b.dataset.to; fit(); }
    });
    wireShot(bar.querySelector('[data-fs="shot"]'), () => FS);
    document.body.appendChild(bar);
    return bar;
  }

  // Zoom setzen (Bildmitte bleibt in etwa stehen)
  const setZ = z => { FS.z = z; FS.el.style.zoom = Math.abs(z - 1) < 0.002 ? '' : z; };
  const charts = () => [...FS.el.querySelectorAll('.bump-wrap')].filter(w => w._draw);
  function zoomTo(z) {
    const s = FS.stage, mx = (s.scrollLeft + s.clientWidth / 2) / s.scrollWidth, my = (s.scrollTop + s.clientHeight / 2) / s.scrollHeight;
    setZ(Math.min(3, Math.max(MIN_ALL, z)));
    charts().forEach(w => w._draw());
    s.scrollLeft = mx * s.scrollWidth - s.clientWidth / 2; s.scrollTop = my * s.scrollHeight - s.clientHeight / 2;
    labels();
  }
  // Überstand in der Breite: 1 = passt, 1.4 = 40 % zu breit (unabhängig vom Zoom messbar)
  const ratio = () => Math.max(0, ...FS.boxes.filter(b => b.isConnected && b.clientWidth).map(b => b.scrollWidth / b.clientWidth));
  function zoomWidth() {
    let z = 1; setZ(z);
    for (let i = 0; i < 6; i++) { const r = ratio(); if (r <= 1.003 || z <= MIN_ALL) break; z = Math.max(MIN_ALL, z / r * 0.998); setZ(z); }
    return z;
  }
  // Größter Zoom, bei dem Breite UND Höhe passen; 0 = passt nie auf einen Schirm
  function zoomAll(zw) {
    const s = FS.stage;
    setZ(zw); if (s.scrollHeight > s.clientHeight * 8) return 0; // lange Listen: Rechenzeit sparen
    const ok = z => { setZ(z); return ratio() <= 1.003 && s.scrollHeight <= s.clientHeight + 1; };
    if (ok(MAX_UP)) return MAX_UP;
    if (!ok(MIN_ALL)) return 0;
    let lo = MIN_ALL, hi = MAX_UP;
    for (let i = 0; i < 7; i++) { const m = Math.sqrt(lo * hi); if (ok(m)) lo = m; else hi = m; }
    return lo;
  }
  function fit() {
    if (!FS || !FS.el.isConnected) return;
    if (FS.mode === 'man') { setZ(FS.z); charts().forEach(w => w._draw()); labels(); return; }
    setZ(1); charts().forEach(w => w._draw(Math.min(w.clientWidth, 900)));
    const zw = zoomWidth(), za = zoomAll(zw), read = zw >= MIN_FIT ? zw : MIN_READ;
    const auto = za >= 0.75 || za >= read ? za : read;
    const all = za && (FS.mode === 'all' || (FS.mode === 'auto' && FS.el.dataset.fsFit === 'all' && za >= 0.45));
    FS.zw = zw; FS.all = za; FS.auto = auto; FS.isAll = !!all && za < auto - 0.02;
    setZ(all ? za : auto); charts().forEach(w => w._draw());
    labels();
  }
  function labels() {
    const b = bar.querySelector('[data-fs="all"]'), man = FS.mode === 'man';
    // Nächster sinnvoller Schritt: Ganz ↔ Lesbar, nach −/+ zurück zur Automatik
    const to = FS.isAll && !man ? 'read' : FS.all && (man || FS.all < FS.auto - 0.02) ? 'all' : man ? 'read' : '';
    b.hidden = !to; b.dataset.to = to;
    b.innerHTML = to === 'all' ? '⤢<span> Ganz</span>' : man ? '↔<span> Breite</span>' : '🔎<span> Lesbar</span>';
    b.title = to === 'all' ? 'Alles auf einen Blick' : man ? 'Auf Bildschirmbreite einpassen' : 'Auf lesbare Größe';
    bar.querySelector('[data-fs="out"]').disabled = FS.z <= MIN_ALL + 0.01;
    bar.querySelector('[data-fs="in"]').disabled = FS.z >= 2.99;
  }

  // Breite, flache Boards (viele Teams, wenige Runden; Tabelle mit data-fs-flip) hochkant
  //  stellen: Teams werden zu Zeilen, Runden zu Spalten. Gilt nur im Vollbild und im Bild daraus.
  function flipTable(t) {
    const rows = [...t.tHead.rows, ...[...t.tBodies].flatMap(b => [...b.rows])];
    const n = t.cloneNode(false); n.removeAttribute('data-fs-flip'); n.classList.add('fs-flipped');
    const head = n.createTHead().insertRow(), body = n.createTBody();
    rows.forEach((r, i) => { const c = r.cells[0].cloneNode(true); if (!i) c.textContent = t.dataset.fsFlip || ''; head.appendChild(c); });
    for (let k = 1; k < rows[0].cells.length; k++) { const tr = body.insertRow(); rows.forEach(r => { if (r.cells[k]) tr.appendChild(r.cells[k].cloneNode(true)); }); }
    return n;
  }

  function enter(el, keep) {
    const root = el.closest('#nativeMain') || document;
    const f = FS = { el, league: el._league, hash: location.hash, idx: hostsOf(root).indexOf(el), title: el.dataset.share, mode: 'auto', z: 1, top: 0, left: 0, native: false };
    if (keep) Object.assign(f, { mode: keep.mode, z: keep.z, native: keep.native });
    const stage = f.stage = document.createElement('div');
    stage.className = 'fs-stage' + (isTable(el) || el.matches('.card') ? ' flat' : ''); stage.tabIndex = -1;
    el.parentNode.insertBefore(stage, el); stage.appendChild(el);
    el.classList.add('fs-on');
    f.flips = [...el.querySelectorAll('table[data-fs-flip]')].map(t => { const n = flipTable(t); t.replaceWith(n); return [t, n]; });
    f.free = scrollers(el); f.free.forEach(x => x.classList.add('fs-free'));
    f.stick = [...el.querySelectorAll('table')].filter(t => t.tHead && t.tHead.rows.length === 1 && t.rows.length > 8);
    f.stick.forEach(t => t.classList.add('fs-stick'));
    f.boxes = [el, ...f.free, ...el.querySelectorAll('.table-wrap, .bump-wrap')];
    // Leiste
    ensureBar();
    bar.querySelector('.fs-name').textContent = el.dataset.share || '';
    f.tools = el.querySelector('[data-fs-tools]');
    bar.querySelector('.fs-extra').replaceChildren(...(f.tools ? [...f.tools.childNodes] : []));
    bar.classList.toggle('has-extra', !!f.tools);
    bar.hidden = false; document.body.classList.add('fs-open');
    const on = bar.querySelector('.fs-extra .active'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    fit();
    if (keep) { stage.scrollTop = keep.top; stage.scrollLeft = keep.left; } else stage.focus({ preventScroll: true });
    stage.addEventListener('scroll', () => { f.top = stage.scrollTop; f.left = stage.scrollLeft; }, { passive: true });
  }
  function leave() {
    const f = FS; if (!f) return; FS = null; clearToast('.fs-toast.turn');
    document.body.classList.remove('fs-open');
    if (bar) { bar.hidden = true; if (f.tools && f.tools.isConnected) f.tools.append(...bar.querySelector('.fs-extra').childNodes); else bar.querySelector('.fs-extra').replaceChildren(); }
    if (!f.el.isConnected) return;
    f.el.style.zoom = ''; f.el.classList.remove('fs-on');
    f.free.forEach(x => x.classList.remove('fs-free')); f.stick.forEach(t => t.classList.remove('fs-stick'));
    f.flips.forEach(([t, n]) => n.replaceWith(t));
    f.stage.replaceWith(f.el);
    f.el.querySelectorAll('.bump-wrap').forEach(w => { if (w._draw) w._draw(); });
    // Zurück an die alte Stelle (nach dem Drehen noch einmal)
    const back = () => { if (!FS && f.el.isConnected) f.el.scrollIntoView({ block: 'nearest' }); };
    requestAnimationFrame(back); setTimeout(back, 400);
  }
  async function openFull(el) {
    enter(el);
    const de = document.documentElement, req = de.requestFullscreen || de.webkitRequestFullscreen;
    const wide = () => FS && FS.zw < 0.74; // im Hochformat zu klein → quer
    const touch = matchMedia('(pointer: coarse)').matches;
    let turned = false;
    if (req && !fsEl()) {
      try {
        await req.call(de);
        if (FS) FS.native = true;
        if (touch && wide() && screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').then(() => { turned = true; }, () => {});
      } catch (e) { /* kein Fullscreen erlaubt (iPhone) → die Bühne reicht */ }
    }
    if (FS) setTimeout(fit, 300);
    if (touch && !turned && wide() && innerHeight > innerWidth) toast('📱 Handy quer drehen, dann ist mehr zu sehen', null, 'turn');
  }
  function closeFull() { leave(); exitFs(); }

  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && FS) closeFull(); });
  const onFsChange = () => { if (FS && FS.native && !fsEl()) leave(); };
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  window.addEventListener('hashchange', () => { if (FS && FS.hash !== location.hash) closeFull(); });
  let rt; window.addEventListener('resize', () => { if (innerWidth > innerHeight) clearToast('.fs-toast.turn'); if (!FS) return; clearTimeout(rt); rt = setTimeout(fit, 140); });

  // ---------- Knöpfe ----------
  // Ohne eigenes data-share automatisch teilbar (Titel = Seitentitel)
  const AUTO = '.bump-card, .mp-scoreboard, .card.tr-nba-result:not(.is-empty), .nba-an-compare, .cw-card, .dr-card';
  const pageTitle = () => (document.title || '').split(' · ')[0] || 'MFHFB HQ';

  // Überschrift ohne ⓘ, Zusätze und Knöpfe
  function cleanTitle(h) {
    const c = h.cloneNode(true);
    c.querySelectorAll('.tip-i, .no-share, button, select, small').forEach(x => x.remove());
    if (c.matches('.group-title')) [...c.children].forEach(x => { if (x.tagName === 'SPAN' && !x.classList.contains('info-tip')) x.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  // Titel für lose Tabellen: nächste Überschrift davor, sonst Seitentitel
  function titleFor(w) {
    let n = w;
    for (let k = 0; k < 4 && n; k++) {
      let p = n.previousElementSibling;
      while (p) {
        const h = /^H[1-4]$/.test(p.tagName) ? p : p.querySelector && p.querySelector('h1, h2, h3');
        const t = h && cleanTitle(h); if (t) return t;
        p = p.previousElementSibling;
      }
      n = n.parentElement;
    }
    return pageTitle();
  }

  // Knöpfe an alle [data-share]-Bereiche hängen (vom Hub nach jedem Rendern aufgerufen)
  function decorate(root, league) {
    root.querySelectorAll(AUTO).forEach(el => {
      if (el.matches('.bump-card') && !el.dataset.fsFit) el.dataset.fsFit = 'all';
      if (el.dataset.share || el.closest('[data-share]')) return;
      el.dataset.share = pageTitle();
    });
    // Tabellen in einen Rahmen packen: Knopf liegt darunter statt in der Scroll-Box
    root.querySelectorAll('.table-wrap').forEach(w => {
      if (w.closest('.no-fs, .fs-host')) return;
      const own = w.hasAttribute('data-share');
      if (!own && w.closest('[data-share]')) return;
      const h = document.createElement('div');
      h.className = 'fs-host'; h.dataset.share = own ? w.dataset.share : titleFor(w);
      if (own) { ['shareWidth', 'fsFit'].forEach(k => { if (w.dataset[k]) h.dataset[k] = w.dataset[k]; }); w.removeAttribute('data-share'); }
      w.parentNode.insertBefore(h, w); h.appendChild(w);
    });
    root.querySelectorAll('[data-share]').forEach(el => {
      el._league = league;
      if (getComputedStyle(el).position === 'static') el.classList.add('share-host');
      // Innere Bereiche: nur 📸 (Vollbild hat der äußerste)
      if (el.parentElement.closest('[data-share]')) {
        if (el.querySelector(':scope > .share-btn')) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'share-btn'; b.title = 'Als Bild teilen / speichern (nur Werte) · lange drücken: mit Erklärungen';
        b.innerHTML = '📸<span> Bild</span>';
        wireShot(b, () => ({ el, league }));
        el.appendChild(b);
        return;
      }
      if (el.querySelector(':scope > .fs-btn')) return;
      const f = document.createElement('button');
      f.type = 'button'; f.className = 'fs-btn no-share'; f.title = 'Vollbild – dort auch 📸 Bild speichern/teilen';
      f.innerHTML = '⛶<span> Vollbild</span>';
      f.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); if (!FS) openFull(el); });
      el.classList.add('has-fs');
      el.appendChild(f);
    });
    // Nach Neu-Rendern derselben Seite: Vollbild wieder öffnen, sonst aufräumen
    if (FS && !FS.el.isConnected) {
      const old = FS, hosts = hostsOf(root);
      const el = old.hash === location.hash ? hosts.find(h => h.dataset.share === old.title) || hosts[old.idx] : null;
      if (el) enter(el, old); else closeFull();
    }
  }

  return { decorate, capture, share };
})();
