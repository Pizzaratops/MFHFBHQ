// ============================================================
//  MFHFB HQ — Teilen als Bild (ersetzt die Share-Cards der alten Seiten)
// ============================================================
//  Jede Seite markiert teilbare Bereiche mit data-share="Titel". Der Hub
//  hängt nach dem Rendern einen kleinen „📸 Teilen“-Knopf an (MFHFB.share.
//  decorate). Klick → Bereich wird per html2canvas (vendor/, lokal, MIT)
//  als PNG gerendert, mit Fußzeile „MFHFB HQ · Liga · Datum“:
//  - Handy mit Web-Share-API: Teilen-Dialog (Instagram, WhatsApp …)
//  - sonst: Download als PNG
//  29.10.2026: Standard = nur Werte (Hinweise/Fußnoten/Erklärungen fallen im
//  Bild weg, SHARE_STRIP); lange drücken bzw. Rechtsklick auf 📸 = mit
//  Erklärungen. Breite Tabellen werden in voller Breite gerendert statt
//  (v. a. auf dem Handy) am Bildschirmrand abgeschnitten.
//  2.12.2026: Vollbild für alle teilbaren Bereiche und alle Tabellen. Normal
//  gibt es nur ⛶ Vollbild; 📸 erscheint erst im Vollbild (Bild wird dann
//  sauber statt gestaucht). Lose Tabellen (.table-wrap) bekommen dafür einen
//  Rahmen (.fs-host). Vollbild bleibt beim Neu-Rendern derselben Seite offen.
//  html2canvas kennt color-mix()/color(srgb …) nicht → die berechneten
//  Farben werden im Klon vorher per Canvas in rgb() umgerechnet.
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

  // Moderne Farbangaben → rgb()/rgba(): 1-Pixel-Canvas zeichnen und zurücklesen
  //  (der fillStyle-Getter liefert in neuen Browsern wieder „color(srgb …)“).
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  function toRgb(v) {
    if (!v || !/color\(|color-mix|oklab|oklch|lab\(|lch\(/.test(v)) return null;
    if (cache.has(v)) return cache.get(v);
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = v; cx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
    const out = a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
    cache.set(v, out);
    return out;
  }
  function flattenColors(srcRoot, cloneRoot) {
    const src = [srcRoot, ...srcRoot.querySelectorAll('*')];
    const dst = [cloneRoot, ...cloneRoot.querySelectorAll('*')];
    src.forEach((el, i) => {
      const d = dst[i]; if (!d || !d.style) return;
      const cs = getComputedStyle(el);
      for (let k = 0; k < cs.length; k++) {
        const prop = cs[k], val = cs.getPropertyValue(prop);
        if (!/color\(|oklab|oklch|color-mix/.test(val)) continue;
        if (/shadow|image/.test(prop)) { d.style.setProperty(prop, 'none'); continue; }
        const r = toRgb(val); if (r) d.style.setProperty(prop, r);
      }
    });
  }

  // Erklärende Elemente, die im „Nur Werte“-Bild wegfallen
  const SHARE_STRIP = '.note:not(.tr-verdict), details, p.muted, .page-sub, .cbb-foot, .kc-more, .share-explain, .rapm-note, .tip-i';

  async function capture(el, title, league, opts = {}) {
    const h2c = await loadLib();
    // Seiten können den Bereich fürs Bild kurz umbauen (z. B. Bump-Chart in voller Bildbreite
    //  neu zeichnen) – _sharePrep() liefert eine Funktion zum Zurücksetzen.
    const restore = typeof el._sharePrep === 'function' ? el._sharePrep() : null;
    try { return await captureInner(h2c, el, title, league, opts); }
    finally { if (restore) restore(); }
  }
  async function captureInner(h2c, el, title, league, opts) {
    const bg = getComputedStyle(document.body).backgroundColor;
    // data-share-width: feste Bildbreite (z. B. Night Card zweispaltig auch vom Handy aus).
    //  windowWidth ≥ Breite, damit die Handy-Media-Queries im Klon nicht greifen.
    const fixedW = +el.dataset.shareWidth || 0;
    // Tabellen mit seitlichem Scrollen (Handy): ganze Breite ins Bild statt abschneiden
    const wide = !fixedW && [el, ...el.querySelectorAll('.table-wrap')].some(w => w.scrollWidth > w.clientWidth + 4);
    const needW = wide ? Math.max(el.scrollWidth, ...[...el.querySelectorAll('.table-wrap')].map(w => w.scrollWidth)) : 0;
    const canvas = await h2c(el, {
      backgroundColor: toRgb(bg) || bg, scale: Math.min(2, window.devicePixelRatio || 1) * 1.5, useCORS: true, logging: false,
      windowWidth: Math.max(document.documentElement.clientWidth, el.scrollWidth + 40, fixedW + 80, wide ? Math.round(needW * 1.6) + 80 : 0),
      onclone: (doc, clone) => {
        flattenColors(el, clone);
        if (typeof el._shareClone === 'function') el._shareClone(clone, doc);
        clone.classList.remove('fs-full', 'is-full');
        clone.querySelectorAll('.share-btn, .no-share, .bump-tip, .fs-btn').forEach(b => b.remove());
        if (!opts.explain) clone.querySelectorAll(SHARE_STRIP).forEach(b => b.remove());
        clone.querySelectorAll('.table-wrap').forEach(w => { w.style.overflow = 'visible'; w.style.maxWidth = 'none'; });
        if (wide) { clone.style.overflow = 'visible'; clone.style.boxSizing = 'border-box'; clone.style.width = 'max-content'; clone.style.minWidth = el.clientWidth + 'px'; clone.style.maxWidth = 'none'; }
        clone.style.padding = '14px';
        if (fixedW) { clone.style.boxSizing = 'border-box'; clone.style.width = fixedW + 'px'; clone.style.maxWidth = 'none'; }
        const f = doc.createElement('div');
        f.textContent = `MFHFB HQ · ${league ? league.short || league.name : ''} · ${new Date().toLocaleDateString('de-DE')}`;
        f.style.cssText = 'grid-column:1/-1;margin-top:10px;font:700 12px "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;opacity:.7;text-align:right';
        f.style.color = toRgb(getComputedStyle(document.body).color) || getComputedStyle(document.body).color;
        clone.appendChild(f);
      },
    });
    return new Promise(res => canvas.toBlob(b => res(b), 'image/png'));
  }

  const slug = s => String(s || 'mfhfb').toLowerCase().normalize('NFD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

  async function share(el, title, league, opts) {
    const blob = await capture(el, title, league, opts);
    const name = `${league ? league.key + '-' : ''}${slug(title)}.png`;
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

  // Ohne eigenes data-share automatisch teilbar (Titel = Seitentitel)
  const AUTO = '.bump-card, .mp-scoreboard, .card.tr-nba-result:not(.is-empty), .nba-an-compare, .cw-card, .dr-card';

  // ---------- Vollbild ----------
  let FS = null; // { hash, idx } – offenes Vollbild, übersteht Neu-Rendern
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const exitFs = () => { if (!fsEl()) return; try { Promise.resolve((document.exitFullscreen || document.webkitExitFullscreen).call(document)).catch(() => {}); } catch (e) { /* egal */ } };
  const hostsOf = root => [...root.querySelectorAll('.has-fs')];
  function setFull(el, on) {
    el.classList.toggle('fs-full', on);
    document.body.classList.toggle('fs-open', on);
    const b = el.querySelector(':scope > .fs-btn');
    if (b) { b.innerHTML = on ? '✕<span> Schließen</span>' : '⛶<span> Vollbild</span>'; b.title = on ? 'Vollbild schließen' : 'Vollbild – danach 📸 für ein sauberes Bild'; }
    const root = el.closest('#nativeMain') || document;
    FS = on ? { hash: location.hash, idx: hostsOf(root).indexOf(el) } : null;
    if (on) el.scrollTop = 0;
  }
  async function openFull(el) {
    setFull(el, true);
    const de = document.documentElement, req = de.requestFullscreen || de.webkitRequestFullscreen;
    if (req && !fsEl()) {
      try {
        await req.call(de);
        // Breite Inhalte (Tabellen, Charts) lieber quer – wo der Browser das erlaubt (Android)
        const wide = el.scrollWidth > window.innerWidth + 8 || [...el.querySelectorAll('.table-wrap')].some(w => w.scrollWidth > w.clientWidth + 8);
        if (wide && screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(() => {});
      } catch (e) { /* kein Fullscreen erlaubt → Overlay reicht */ }
    }
  }
  function closeFull(el) { if (el) setFull(el, false); else { FS = null; document.body.classList.remove('fs-open'); } exitFs(); }
  document.addEventListener('keydown', ev => { if (ev.key !== 'Escape') return; const el = document.querySelector('.fs-full'); if (el) closeFull(el); });
  const onFsChange = () => { if (fsEl()) return; const el = document.querySelector('.fs-full'); if (el) setFull(el, false); };
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  // Titel für lose Tabellen: nächste Überschrift davor, sonst Seitentitel
  function titleFor(w) {
    let n = w;
    for (let k = 0; k < 4 && n; k++) {
      let p = n.previousElementSibling;
      while (p) { if (/^H[1-4]$/.test(p.tagName)) return p.textContent.trim(); if (p.querySelector && p.querySelector('h1,h2,h3')) return p.querySelector('h1,h2,h3').textContent.trim(); p = p.previousElementSibling; }
      n = n.parentElement;
    }
    return (document.title || '').split(' · ')[0] || 'MFHFB HQ';
  }

  // Knöpfe an alle [data-share]-Bereiche hängen (vom Hub nach jedem Rendern aufgerufen)
  function decorate(root, league) {
    root.querySelectorAll(AUTO).forEach(el => {
      if (el.dataset.share || el.closest('[data-share]')) return;
      el.dataset.share = (document.title || '').split(' · ')[0] || 'MFHFB HQ';
    });
    // Lose Tabellen in einen teilbaren Rahmen packen
    root.querySelectorAll('.table-wrap').forEach(w => {
      if (w.closest('[data-share], .no-fs, .fs-host')) return;
      const h = document.createElement('div');
      h.className = 'fs-host'; h.dataset.share = titleFor(w);
      w.parentNode.insertBefore(h, w); h.appendChild(w);
    });
    root.querySelectorAll('[data-share]').forEach(el => {
      if (!el.querySelector(':scope > .share-btn')) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'share-btn'; b.title = 'Als Bild teilen / speichern (nur Werte) · lange drücken: mit Erklärungen';
        b.innerHTML = '📸<span> Teilen</span>';
        const run = async explain => {
          b.disabled = true; const old = b.innerHTML; b.innerHTML = explain ? '📝⏳' : '⏳';
          try { const r = await share(el, el.dataset.share, league, { explain }); b.innerHTML = r === 'downloaded' ? '✅' : old; }
          catch (e) { console.error(e); b.innerHTML = '⚠️'; b.title = 'Fehler: ' + e.message; }
          setTimeout(() => { b.innerHTML = old; b.disabled = false; }, 1500);
        };
        // Tippen = nur Werte; lange drücken (550 ms) oder Rechtsklick = mit Erklärungen
        let timer = null, longDone = false;
        b.addEventListener('pointerdown', () => { longDone = false; timer = setTimeout(() => { longDone = true; run(true); }, 550); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, () => clearTimeout(timer)));
        b.addEventListener('contextmenu', ev => { ev.preventDefault(); clearTimeout(timer); if (!longDone) { longDone = true; run(true); } });
        b.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); if (longDone) { longDone = false; return; } run(false); });
        if (getComputedStyle(el).position === 'static') el.classList.add('share-host');
        el.appendChild(b);
      }
      // Vollbild-Knopf: nur am äußersten Bereich; die Bump-Karte hat ihren eigenen
      if (el.parentElement.closest('[data-share]') || el.querySelector(':scope > [data-full]') || el.querySelector(':scope > .fs-btn')) return;
      const f = document.createElement('button');
      f.type = 'button'; f.className = 'fs-btn no-share'; f.title = 'Vollbild – danach 📸 für ein sauberes Bild';
      f.innerHTML = '⛶<span> Vollbild</span>';
      f.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); if (el.classList.contains('fs-full')) closeFull(el); else openFull(el); });
      el.classList.add('has-fs');
      el.appendChild(f);
    });
    // Nach Neu-Rendern derselben Seite: Vollbild wieder öffnen, sonst aufräumen
    if (FS && !document.querySelector('.fs-full')) {
      const el = FS.hash === location.hash ? hostsOf(root)[FS.idx] : null;
      if (el) setFull(el, true); else closeFull(null);
    }
  }

  return { decorate, capture, share };
})();
