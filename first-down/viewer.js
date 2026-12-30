// ============================================================
//  FIRST DOWN — Viewer für Karriere, NFL-Woche und Kids (22.12.2026)
// ============================================================
//  Stand vorher dreimal im Code (career.js, kids.js, game.js):
//   - html(): Feld mit den drei Ansichten und der Knopfleiste
//   - make(): Abspielen, Standbild, Read-Overlay, Replay des besten Reads
//   - Ansicht (8-bit, Ego, von oben), Tempo und Vollbild für alle Seiten
//   - dock(): rückt Tafel, Feld und Panel ins Bild (die Größen stehen in fd.css unter „Spielfläche“)
//  Lädt nach sim.js und model.js.
// ============================================================
(function () {
  'use strict';
  const { buildSim, PixelView, TopView, EgoView } = window.FDSIM;
  const { MODEL, clamp, bestOf, runMean, yacF } = window.FDMODEL;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const AU = n => window.FDAUDIO && window.FDAUDIO.fx(n);

  // ---------- Ansicht und Tempo (gemerkt für alle Seiten) ----------
  // Auf dem Handy startet die Draufsicht (klarer: Links ist links), sonst die 8-bit-Ansicht
  const KEY = 'mfhfb:fd-view', VIEWS = ['pixel', 'ego', 'top'];
  const narrow = () => !!(window.matchMedia && window.matchMedia('(max-width: 700px)').matches);
  let view = null, speed = 1, cur = null;
  try { view = localStorage.getItem(KEY); if (!view) { const s = JSON.parse(localStorage.getItem('mfhfb:fd-career') || 'null'); if (s && s.viewSet) view = s.view; } } catch (e) {}
  if (VIEWS.indexOf(view) < 0) view = narrow() ? 'top' : 'pixel';

  // Emoji vorn in einen eigenen Kasten: fällt am Handy weg, damit die Leiste in eine Zeile passt
  const icon = s => String(s).replace(/^(\S+) /, '<span class="em">$1 </span>');

  // o: { id, names: [8-bit, Ego, von oben], speed: true|false, fs, fsOff: Beschriftung des Vollbild-Knopfs }
  function html(o) {
    o = o || {}; const nm = o.names || ['👾 8-bit', '🎮 Ego', '🗺️ Von oben'];
    return `<div class="c-viewer"${o.id ? ` id="${o.id}"` : ''}>
      <div class="g-screen c-screen">
        <canvas class="pix c-pix"></canvas><canvas class="c-top" hidden></canvas><canvas class="pix c-ego" hidden></canvas>
        <div class="c-ovl" hidden></div>
        <div class="c-eyes" hidden></div>
        <div class="c-timer" hidden><i></i></div>
        <div class="g-label" role="status" hidden></div>
      </div>
      <div class="g-ctrl">
        <div class="fd-seg" role="group" aria-label="Ansicht">${VIEWS.map((v, i) => `<button type="button" data-fdview="${v}">${icon(nm[i])}</button>`).join('')}</div>
        ${o.speed === false ? '' : `<div class="fd-seg" role="group" aria-label="Tempo">${[[0.5, '½×', 'Halbe Geschwindigkeit'], [1, '1×', 'Normale Geschwindigkeit']].map(([s, t, h]) => `<button type="button" data-fdspeed="${s}" title="${h}">${t}</button>`).join('')}</div>`}
        <button class="fd-btn" type="button" data-fdfs title="Vollbild an oder aus"><span class="fs-on">⛶<span class="wide"> ${o.fs || 'Vollbild'}</span></span><span class="fs-off">✕<span class="wide"> ${o.fsOff || 'Vollbild beenden'}</span></span></button>
      </div></div>`;
  }

  // Knöpfe auseinanderschieben, bis sich keine zwei mehr überdecken (Mittelpunkt x/y, Breite w, Höhe h).
  // fix: Kästen, die stehen bleiben (Hinweis oben, Tipp-Knopf unten rechts)
  function spread(b, W, H, gap, fix) {
    const all = b.concat(fix || []), nb = b.length;
    for (let n = 0; n < 80; n++) {
      let moved = false;
      for (let i = 0; i < nb; i++) for (let j = i + 1; j < all.length; j++) {
        const p = all[i], q = all[j], still = j >= nb, dx = q.x - p.x, dy = q.y - p.y, ox = (p.w + q.w) / 2 + gap - Math.abs(dx), oy = (p.h + q.h) / 2 + gap - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        moved = true;
        const k = still ? 1 : 0.5;
        if (ox < oy) { const s = (dx < 0 ? -1 : 1) * ox; p.x -= s * k; if (!still) q.x += s * k; } else { const s = (dy < 0 ? -1 : 1) * oy; p.y -= s * k; if (!still) q.y += s * k; }
      }
      b.forEach(p => { p.x = clamp(p.x, p.w / 2 + 2, W - p.w / 2 - 2); p.y = clamp(p.y, p.h / 2 + 2, H - p.h / 2 - 2); });
      if (!moved) break;
    }
    return b;
  }

  // Disguise: from = { id: [x, d] }, so stand die Defense im Bild vor dem Snap. Ergebnis: Bild n Sekunden nach dem Aufstellen,
  // bis alle in der echten Coverage stehen (T). Jeder läuft zum nächsten Platz seiner Position (die beiden Safeties sehen gleich aus)
  function disguise(sim, from) {
    const to = sim.frames[0].P, d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, by = {}, A = {};
    sim.actors.forEach(a => { if (a.side === 'def' && from[a.id]) (by[a.lab] = by[a.lab] || []).push(a.id); });
    Object.keys(by).forEach(lab => {
      const ids = by[lab]; let best = ids, cost = 1e9;
      const go = (left, acc, c) => { if (c >= cost) return; if (!left.length) { cost = c; best = acc; return; } left.forEach(f => go(left.filter(x => x !== f), acc.concat(f), c + d2(from[f], to[ids[acc.length]]))); };
      go(ids, [], 0); ids.forEach((id, i) => { A[id] = from[best[i]]; });
    });
    const T = clamp(Math.sqrt(Math.max(0, ...Object.keys(A).map(id => d2(A[id], to[id])))) / 6, 0.6, 1.7);
    const at = t => { const k = clamp(t / T, 0, 1), e = k * k * (3 - 2 * k), P = Object.assign({}, to); Object.keys(A).forEach(id => { P[id] = [A[id][0] + (to[id][0] - A[id][0]) * e, A[id][1] + (to[id][1] - A[id][1]) * e]; }); return { t: 0, P, ball: sim.frames[0].ball }; };
    const rings = {}; Object.keys(A).forEach(id => { if (d2(A[id], to[id]) > 9) rings[id] = '#ffd84d'; }); // wer mehr als 3 Yards läuft, bekommt einen Ring
    return { T, rings, frames: t => { const n = Math.floor(t * 7) % 2 ? 6 : 2, F = sim.frames.slice(); F[n - 2] = F[n - 1] = at(t - 1 / 15); F[n] = at(t); return [F, n]; } }; // n = 2 oder 6: die Beine wechseln
  }

  // o: { pace: Tempo-Faktor, lead: Sekunden Standbild vor dem Snap, label: sim => 'Text' oder 'Text|zweite Zeile' }
  function make(root, o) {
    o = o || {};
    if (cur) cur.cancel();
    anchor(root);
    const q = s => root.querySelector(s), pixC = q('.c-pix'), topC = q('.c-top'), egoC = q('.c-ego');
    const R = { pixel: PixelView(pixC), top: TopView(topC), ego: EgoView(egoC) };
    const V = cur = { root, ovl: q('.c-ovl'), eyes: q('.c-eyes'), label: q('.g-label'), timer: q('.c-timer'), raf: 0, last: null, read: null };
    V.view = () => R[view];
    V.sync = () => {
      pixC.hidden = view !== 'pixel'; topC.hidden = view !== 'top'; egoC.hidden = view !== 'ego';
      root.dataset.view = view;
      root.querySelectorAll('[data-fdview]').forEach(b => { b.classList.toggle('on', b.dataset.fdview === view); b.setAttribute('aria-pressed', String(b.dataset.fdview === view)); });
      root.querySelectorAll('[data-fdspeed]').forEach(b => b.classList.toggle('on', +b.dataset.fdspeed === speed));
    };
    V.draw = (sim, fi, ctx) => { V.last = { sim, fi, ctx }; R[view].draw(sim, fi, ctx); };
    V.redraw = () => { if (V.last) V.draw(V.last.sim, V.last.fi, V.last.ctx); if (V.read) V.read.place(); };
    V.still = (sim, ctx) => { V.stop(); V.label.hidden = true; Object.keys(R).forEach(k => R[k].reset()); V.draw(sim, 0, ctx); }; // Bild vor dem Snap
    V.stop = () => { cancelAnimationFrame(V.raf); V.raf = 0; };
    // Alles anhalten (Seite wechseln, neuer Spielzug): Animation, offener Read, Overlays
    V.cancel = () => { V.stop(); if (V.read) V.read.close(); V.replaying = null; V.ovl.hidden = true; V.ovl.innerHTML = ''; V.eyes.hidden = true; V.timer.hidden = true; playing(false); };

    // Ab Bild `from` abspielen, bei Spielzeit stopT anhalten (Read), am Ende done(letztes Bild)
    V.play = (sim, ctx, from, stopT, done) => {
      if (stopT != null) { ctx.readT = stopT; ctx.readRun = sim.type === 'run'; } // Kamera im Read-Moment: siehe readZoom in sim.js; ctx.focus = Receiver zur Auswahl
      V.stop();
      if (!from) { Object.keys(R).forEach(k => R[k].reset()); V.label.hidden = true; }
      let eye = null; const look = t => { // Blick des QB mitlesen (ctx.looks)
        const l = ctx.looks.find(x => t >= x.t0 && t < x.t1) || null; if (l === eye) return; eye = l;
        V.eyes.hidden = !l; if (l) { V.eyes.textContent = '👀 ' + l.text; V.eyes.className = 'c-eyes' + (l.open ? ' open' : ''); }
      };
      const D = !from && ctx.shown ? disguise(sim, ctx.shown) : null, HOLD = 0.6; // ctx.shown: Die Defense hat etwas anderes gezeigt
      const lead = D ? HOLD + D.T + 0.4 : !from && sim.routes && ctx.routes !== false ? o.lead || 1.1 : 0;
      if (D) { V.eyes.textContent = '🎭 Disguise! Die Defense verschiebt sich.'; V.eyes.className = 'c-eyes'; V.eyes.hidden = false; }
      ctx.rings = D && D.rings;
      let fi = from || 0, last = 0, acc = -lead, labeled = !!from && sim.frames[fi].t >= sim.labelAt;
      const step = ts => {
        if (!last) last = ts;
        acc += Math.min((ts - last) / 1000, 0.25) * speed * (o.pace || 1) * (eye ? 0.7 : 1); last = ts; // nach einem Tab-Wechsel nicht vorspringen
        while (acc >= sim.dt && fi < sim.frames.length - 1) { if (stopT != null && sim.frames[fi + 1].t > stopT) break; fi++; acc -= sim.dt; }
        if (D && acc < 0) { const [F, n] = D.frames(lead + acc - HOLD); V.draw(Object.assign({}, sim, { frames: F }), n, ctx); V.raf = requestAnimationFrame(step); return; }
        if (D && ctx.rings) { ctx.rings = null; V.eyes.hidden = true; }
        V.draw(sim, fi, ctx); if (ctx.looks) look(sim.frames[fi].t);
        if (!labeled && sim.label && sim.frames[fi].t >= sim.labelAt) { labeled = true; showLabel(sim); }
        if (fi >= sim.frames.length - 1 || (stopT != null && sim.frames[fi + 1].t > stopT)) { V.raf = 0; if (done) done(fi); return; }
        V.raf = requestAnimationFrame(step);
      };
      V.raf = requestAnimationFrame(step);
    };
    function showLabel(sim) {
      const [big, small] = String(o.label ? o.label(sim) : sim.label).split('|');
      V.label.textContent = big; V.label.hidden = false;
      if (small) { const s = document.createElement('small'); s.textContent = small; V.label.appendChild(s); }
      V.label.className = 'g-label' + (sim.td ? ' td' : sim.turnover || sim.type === 'sack' || sim.safety ? ' bad' : '');
      AU(sim.td ? 'touchdown' : sim.turnover || sim.safety ? 'turnover' : sim.type === 'sack' ? 'sack' : sim.type === 'inc' ? 'incomplete' : 'tackle');
    }

    // ---------- Read: Bild steht, eine Option antippen ----------
    // r: { hint, button: x => HTML, tip: Text des Tipp-Knopfs oder null, onTip(knopf), time: Sekunden oder null }
    V.ask = (ro, ctx, frame, r, onPick) => {
      const run = ro.kind === 'run';
      V.ovl.innerHTML = ''; V.ovl.hidden = false;
      const btns = ro.opts.map(x => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'c-pick' + (run ? ' lane' : ''); b.dataset.oid = x.id; b.innerHTML = r.button(x);
        b.addEventListener('click', e => { e.stopPropagation(); finish(x); });
        V.ovl.appendChild(b); return b;
      });
      // Gap-Anzeige: Lücken und die freien Verteidiger darin einblenden (Farben erst mit Tipp)
      if (run) { ctx.gaps = ro; ctx.gapHint = false; if (V.last) V.draw(V.last.sim, V.last.fi, ctx); }
      const place = () => {
        V.ovl.dataset.view = view; // Tipp-Knopf: von der Seite gesehen unten links (rechts laufen die Receiver)
        const W = V.ovl.clientWidth || 640, H = V.ovl.clientHeight || 400, box = V.ovl.getBoundingClientRect();
        const fix = [...V.ovl.querySelectorAll('.c-ovl-hint, .c-ovl-tip')].concat(exit && exit.getClientRects().length ? exit : []).map(e => { const q = e.getBoundingClientRect(); return { x: q.left - box.left + q.width / 2, y: q.top - box.top + q.height / 2, w: q.width, h: q.height }; });
        const pts = ro.opts.map((x, i) => { const [fx, fy] = R[view].project(run ? [x.x, R[view].laneD || 1.5] : frame.P[x.id], ctx, run); return { x: fx * W, y: fy * H, w: btns[i].offsetWidth || 48, h: btns[i].offsetHeight || 48 }; });
        spread(pts, W, H, 3, fix).forEach((p, i) => { btns[i].style.left = p.x + 'px'; btns[i].style.top = p.y + 'px'; });
      };
      const hint = document.createElement('div'); hint.className = 'c-ovl-hint'; hint.innerHTML = esc(r.hint) + leadNote(ro); V.ovl.appendChild(hint);
      if (r.tip) {
        const tb = document.createElement('button'); tb.type = 'button'; tb.className = 'c-ovl-tip'; tb.textContent = r.tip;
        tb.addEventListener('click', e => {
          e.stopPropagation(); tb.remove();
          const best = bestOf(ro).id;
          btns.forEach((b, i) => { if (b.dataset.oid === best) { b.classList.add('best'); if (r.onTip) r.onTip(b); } if (run) b.classList.add(ro.opts[i].open >= 0.9 ? 'open' : ro.opts[i].open >= 0.55 ? 'mid' : 'shut'); });
          if (run) ctx.gapHint = true;
          V.redraw();
        });
        V.ovl.appendChild(tb);
      }
      let iv = 0, open = true;
      const close = () => { if (!open) return false; open = false; clearInterval(iv); V.read = null; ctx.gaps = null; ctx.gapHint = false; V.ovl.hidden = true; V.ovl.innerHTML = ''; V.timer.hidden = true; return true; };
      const finish = x => { if (close()) { AU('click'); onPick(x); } };
      if (r.time) {
        let left = r.time; const bar = V.timer.querySelector('i'); V.timer.hidden = false; bar.style.width = '100%';
        iv = setInterval(() => { if (document.hidden) return; left -= 0.1; bar.style.width = clamp(left / r.time * 100, 0, 100) + '%'; if (left <= 0) finish(null); }, 100);
      }
      V.read = { place, close };
      place();
    };

    // ---------- Denselben Snap mit dem besten Read zeigen (ändert nichts am Spielstand) ----------
    // p: { o, d, ro, st, seed, ctx, hint: Text, onEnd }
    V.replay = p => {
      const best = bestOf(p.ro), run = p.ro.kind === 'run';
      const dec = run ? { type: 'run', yards: Math.max(2, Math.round(runMean(p.o, p.d, p.st, best))) } : { type: 'comp', yac: MODEL[p.o][p.d].yac * yacF(best.open) };
      const sim = buildSim(p.o, p.d, dec, p.st.yl, Object.assign({ seed: p.seed }, run ? { lane: best.x } : { target: best.id }));
      V.cancel();
      V.ovl.innerHTML = `<div class="c-ovl-hint">${esc(p.hint)}${leadNote(p.ro)}</div>`; V.ovl.hidden = false; playing(true); AU('snap');
      if (run) { p.ctx.gaps = p.ro; p.ctx.gapHint = true; p.ctx.readT = p.ro.tDec; p.ctx.readRun = true; }
      const end = () => { if (V.replaying !== end) return; V.replaying = null; p.ctx.gaps = null; p.ctx.gapHint = false; V.cancel(); if (p.onEnd) p.onEnd(); };
      V.replaying = end;
      V.play(sim, p.ctx, 0, null, end);
    };
    V.sync(); dock(true);
    return V;
  }

  // Gelber Kreis im Read: Den nimmt gleich ein Vorblocker oder ein Blocker aus dem Double Team
  const leadNote = ro => ro.kind === 'run' && (ro.leads || []).length ? '<small>Gelb: Den nimmt gleich ein Blocker</small>' : '';
  // ---------- Platz: Tafel, Feld und Panel ins Bild rücken (Größen: fd.css, „Spielfläche“) ----------
  const mq = q => !!(window.matchMedia && window.matchMedia(q).matches), upright = () => mq('(orientation: portrait)');
  const inFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement || document.body.classList.contains('pseudo-fs'));
  function anchor(root) { // Merkpunkt über der Anzeigetafel: Klebende Kästen verraten ihren eigentlichen Platz nicht
    const top = root.closest('.c-play') && (root.closest('.c-play').querySelector('.c-score') || root.closest('.c-grid')); if (!top || (top.previousElementSibling && top.previousElementSibling.classList.contains('c-dock'))) return;
    const a = document.createElement('div'); a.className = 'c-dock'; top.parentNode.insertBefore(a, top);
  }
  // Hochkant kleben Tafel und Feld oben: Die Seite rastet nach jedem Spielzug und in jedem Untermenü ein, das Panel beginnt dann genau unter dem Feld.
  // Quer liegt das Panel daneben: nur am Anfang und beim Snap (start = true), und nur, wenn etwas abgeschnitten wäre
  function dock(start) {
    if (!cur || (!upright() && start !== true)) return;
    requestAnimationFrame(() => {
      const root = cur && cur.root, play = root && root.closest('.c-play'), a = play && play.querySelector('.c-dock'); if (!a || !play.getClientRects().length) return;
      const sb = play.querySelector('.c-score'), up = upright();
      if (sb) document.documentElement.style.setProperty('--sb', sb.offsetHeight + 'px'); // so viel Platz braucht die Anzeigetafel über dem Feld
      if (up && !sb) return; // Drills hochkant: Frage und Feld passen auch so
      const fs = inFs() && play.closest('.fd-fsroot'), at = fs ? fs.scrollTop : window.scrollY, off = fs ? at - fs.getBoundingClientRect().top : at, top = a.getBoundingClientRect().top;
      let y = Math.round(top + off);
      if (!up) {
        const low = root.getBoundingClientRect().bottom, hd = fs ? null : document.querySelector('.fd-top'), cover = hd && getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0;
        if (top >= cover && low <= window.innerHeight + 1) return; // alles zu sehen
        y = low + off <= window.innerHeight + 1 ? 0 : y - 8;
      }
      if (Math.abs(at - y) > 3) (fs || window).scrollTo({ top: y, behavior: mq('(prefers-reduced-motion: reduce)') ? 'auto' : 'smooth' });
    });
  }
  // Während des Spielzugs (Klasse für Tests und CSS), beim Snap muss das Feld im Bild sein
  function playing(on) { document.body.classList.toggle('fd-playing', on); if (on) dock(true); }

  // ---------- Vollbild ----------
  // iPhones können kein Element-Vollbild: dann füllt die Seite per CSS den Bildschirm (pseudo-fs)
  const redrawSoon = ms => setTimeout(() => { if (cur && document.body.contains(cur.root)) cur.redraw(); }, ms);
  const fsRoot = document.querySelector('.fd-fsroot'); let exit = null;
  if (fsRoot) { // Ausgang für alles ohne Leiste (Büro, Lektion, Auswertung). Die Seiten bauen ihren Inhalt neu auf, dann muss er wieder dazu
    exit = document.createElement('button'); exit.type = 'button'; exit.className = 'fd-fsx'; exit.dataset.fdfs = ''; exit.textContent = '✕'; exit.title = 'Vollbild beenden'; exit.setAttribute('aria-label', 'Vollbild beenden');
    fsRoot.appendChild(exit);
    if (window.MutationObserver) new MutationObserver(() => { if (exit.parentNode !== fsRoot) fsRoot.appendChild(exit); }).observe(fsRoot, { childList: true });
  }
  let hintH = 0;
  function fsChanged() {
    const on = inFs(); document.body.classList.toggle('fd-fs', on);
    redrawSoon(150); setTimeout(() => dock(true), 220); clearTimeout(hintH);
    if (on) hintH = setTimeout(() => { if (inFs() && upright() && mq('(max-width: 960px)')) say('📱 Quer halten: Dann wird das Feld größer.'); }, 900);
  }
  function say(text) { // kurzer Hinweis am unteren Rand, auch im Vollbild sichtbar
    const n = document.createElement('div'); n.className = 'fd-toast'; n.setAttribute('role', 'status'); n.textContent = text; (inFs() && fsRoot || document.body).appendChild(n); setTimeout(() => n.remove(), 3200);
  }
  function fullscreen(want) { // want: true an, false aus, sonst umschalten
    const B = document.body.classList, on = inFs(); if (want === on || !fsRoot) return;
    if (on) { if (document.fullscreenElement) document.exitFullscreen(); else if (document.webkitFullscreenElement) document.webkitExitFullscreen(); if (B.contains('pseudo-fs')) { B.remove('pseudo-fs'); fsChanged(); } return; }
    const req = fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen, fake = () => { B.add('pseudo-fs'); fsChanged(); };
    if (req) Promise.resolve(req.call(fsRoot)).then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(fake); else fake();
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, fsChanged));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('pseudo-fs')) fullscreen(false); });
  let rz = 0, wide = window.innerWidth; // Drehen, Fenster ziehen (nicht: Adressleiste klappt ein)
  window.addEventListener('resize', () => { clearTimeout(rz); rz = redrawSoon(120); if (window.innerWidth !== wide) { wide = window.innerWidth; setTimeout(() => dock(true), 200); } });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-fdview], [data-fdspeed], [data-fdfs]');
    if (!t) return;
    if (t.dataset.fdview) { view = t.dataset.fdview; try { localStorage.setItem(KEY, view); } catch (er) {} if (cur) { cur.sync(); cur.redraw(); } }
    else if (t.dataset.fdspeed) { speed = +t.dataset.fdspeed; if (cur) cur.sync(); }
    else fullscreen();
  });

  window.FDVIEW = { html, make, playing, dock, fullscreen, spread, get view() { return view; }, get cur() { return cur; } };
})();
