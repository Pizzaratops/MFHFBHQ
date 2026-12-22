// ============================================================
//  FIRST DOWN — Lernbereich: Feld (SVG), Animation, Karten
// ============================================================
//  Zwei Arten von Szenen, beide gleich gezeichnet:
//   buildScene(): Skizze von Hand (tree.js/lernen.js, Laufwege und Zonen)
//   simScene():   Play gegen Coverage aus der Simulation (sim.js), für die Leiste unter dem Feld
//  Adresse: #/seite oder #/seite/knopf (z. B. #/o-pass-smash/c2)
// ============================================================
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const W = 53.3, TOP = 26, H = 36;           // sichtbar: d = +26 … −10
  const Y = d => TOP - d;
  const $ = s => document.querySelector(s);
  const SIM = window.FDSIM, FM = window.FDMODEL;
  const small = () => window.innerWidth < 700; // Handy: Figuren und Schrift im Feld größer

  const NAMES = {
    LT: 'Left Tackle (Offensive Line)', LG: 'Left Guard (Offensive Line)', C: 'Center (Offensive Line): gibt den Snap',
    RG: 'Right Guard (Offensive Line)', RT: 'Right Tackle (Offensive Line)', TE: 'Tight End', QB: 'Quarterback',
    HB: 'Halfback / Running Back', FB: 'Fullback', X: 'Wide Receiver außen links', SL: 'Wide Receiver im Slot', SL2: 'Wide Receiver im Slot', Z: 'Wide Receiver außen rechts', TE2: 'Tight End', TE3: 'Tight End', H: 'Zweiter Running Back',
    LE: 'Defensive End', RE: 'Defensive End', DT1: 'Defensive Tackle', DT2: 'Defensive Tackle',
    LB1: 'Linebacker', LB2: 'Linebacker', LB3: 'Linebacker', CB1: 'Cornerback', CB2: 'Cornerback', NB: 'Nickelback (deckt den Slot)',
    FS: 'Safety', SS: 'Safety',
  };
  const SPEED = { T: 2.6, G: 2.6, C: 2.6, QB: 3.2, HB: 6.5, FB: 5.5, TE: 6, WR: 7.2, DE: 4, DT: 3.6, LB: 5, CB: 6.6, NB: 6.6, S: 6.6 };

  // ---------- Glossar-Markup ----------
  const GL = FD_GLOSSARY;
  const glossKey = k => Object.keys(GL).find(g => g.toLowerCase() === k.toLowerCase());
  function rich(s) {
    if (!s) return '';
    return s.replace(/\{([^}|]+)(?:\|([^}]+))?\}/g, (m, k, label) => {
      const key = glossKey(k.trim());
      const shown = label || k;
      if (!key) return shown;
      return `<span class="term" tabindex="0" data-tip="${esc(key + ': ' + GL[key])}">${shown}</span>`;
    });
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  // ---------- Pfad-Mathematik ----------
  // Track: Liste von Segmenten {t0,t1,a,b} plus Pausen; pos(t)
  function buildTrack(start, spec, role, delay0) {
    const sp = (spec && spec.speed) || SPEED[role] || 5;
    const segs = [];
    let t = delay0 + (spec && spec.delay || 0), cur = start;
    (spec && spec.path || []).forEach(w => {
      const nx = [start[0] + w[0], start[1] + w[1]];
      const dist = Math.hypot(nx[0] - cur[0], nx[1] - cur[1]);
      const dur = Math.max(dist / sp, 0.05);
      segs.push({ t0: t, t1: t + dur, a: cur, b: nx });
      t += dur; cur = nx;
      if (w[2]) { segs.push({ t0: t, t1: t + w[2], a: cur, b: cur }); t += w[2]; }
    });
    return { start, segs, end: t, last: cur };
  }
  function trackPos(tr, t) {
    if (!tr.segs.length || t <= tr.segs[0].t0) return tr.start;
    for (const s of tr.segs) {
      if (t <= s.t1) { const f = (t - s.t0) / (s.t1 - s.t0 || 1); return [s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f]; }
    }
    return tr.last;
  }
  const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- Szene aus Diagramm ----------
  function buildScene(dg) {
    const snap = dg.snap || 0;
    const players = [];
    const offF = FD_OFF[dg.off] || {}, defF = dg.defF || (dg.def ? FD_DEF[dg.def] : null);
    Object.keys(offF).forEach(id => {
      const [x, d, lab] = offF[id];
      const spec = dg.paths && dg.paths[id];
      players.push({ id, side: 'off', lab, role: lab, start: [x, d], spec, track: buildTrack([x, d], spec, lab, snap) });
    });
    if (defF) Object.keys(defF).forEach(id => {
      const [x, d, lab] = defF[id];
      const spec = dg.dpaths && dg.dpaths[id];
      const p = { id, side: 'def', lab, role: lab, start: [x, d], spec };
      if (!(spec && spec.follow)) p.track = buildTrack([x, d], spec, lab, 0);
      players.push(p);
    });
    const byId = {}; players.forEach(p => { byId[p.id] = p; });
    const pos = (p, t) => {
      if (p.track) {
        if (sackInfo && p.id === 'QB' && t > sackInfo.at) return trackPos(p.track, sackInfo.at);
        return trackPos(p.track, t);
      }
      const tgt = byId[p.spec.follow];
      const tp = pos(tgt, Math.max(0, t - snap - (p.spec.lag || 0)) + snap);
      const want = [tp[0] + p.spec.off[0], tp[1] + p.spec.off[1]];
      return lerp(p.start, want, clamp((t - snap) / 0.6, 0, 1));
    };
    const sackInfo = dg.sack ? { by: dg.sack.by, at: dg.sack.at + snap } : null;

    // Ball-Ereignisse
    const ev = [];
    if (byId.C && byId.QB) ev.push({ type: 'snap', t0: snap, t1: snap + 0.22, to: 'QB' });
    (dg.ball || []).forEach(b => {
      if (b[0] === 'pass') ev.push({ type: 'pass', to: b[1], t0: b[2] + snap, t1: b[2] + snap + b[3] });
      else ev.push({ type: b[0], to: b[1], t0: b[2] + snap, t1: b[2] + snap });
    });
    ev.sort((a, b) => a.t0 - b.t0);
    // Wurfpunkt / Fangpunkt vorab berechnen
    let holder = 'C';
    ev.forEach(e => {
      e.from = holder;
      if (e.type === 'pass') { e.a = pos(byId[holder], e.t0); e.b = pos(byId[e.to], e.t1); }
      if (e.type === 'snap' || e.type === 'pass' || e.type === 'hand') holder = e.to;
    });
    const ballPos = t => {
      let h = 'C';
      for (const e of ev) {
        if (t < e.t0) break;
        if (e.type === 'pass' && t < e.t1) { const f = (t - e.t0) / (e.t1 - e.t0); const p = lerp(e.a, e.b, f); return { p, air: Math.sin(f * Math.PI) }; }
        if (e.type === 'snap' && t < e.t1) { const f = (t - e.t0) / (e.t1 - e.t0); return { p: lerp(pos(byId.C, t), pos(byId.QB, t), f), air: 0 }; }
        if (e.type !== 'fake') h = e.to;
      }
      const hp = byId[h] ? pos(byId[h], t) : [26.65, 0];
      return { p: [hp[0] + 0.55, hp[1] + 0.35], air: 0, holder: h };
    };
    let end = snap + 0.6;
    players.forEach(p => { if (p.track) end = Math.max(end, p.track.end); });
    ev.forEach(e => { end = Math.max(end, e.t1 + 0.8); });
    if (sackInfo) end = Math.max(end, sackInfo.at + 1);
    end = Math.max(end, 1.2) + 0.6;
    // Laufwege als Linien: geplanter Weg, bei Man Coverage der abgelaufene
    players.forEach(p => {
      if (!p.spec) return;
      if (p.track) p.line = [p.start].concat(p.track.segs.filter(s => s.a !== s.b).map(s => s.b));
      else { p.line = []; for (let t = 0; t <= end; t += 0.1) p.line.push(pos(p, t)); }
    });
    return { players, pos, ballPos, end, snap, hasBall: !!(byId.C && byId.QB), names: dg.names, zones: dg.zones,
      sack: sackInfo && { at: sackInfo.at, pos: t => pos(byId.QB, t) }, note: dg.note && { at: dg.note.at + snap, text: dg.note.text, bad: dg.note.bad },
      passes: ev.filter(e => e.type === 'pass').map(e => [e.a, e.b]) };
  }

  // ---------- Szene aus der Simulation: Play o gegen Coverage d ----------
  const fits = (o, d) => (' ' + FD_FIT[o] + ' ').indexOf(' ' + d + ' ') >= 0;
  // Aus mehreren Varianten die typische nehmen: Passt das Play, ist der wichtige Receiver frei, sonst ist er zu
  function demo(o, d) {
    const run = SIM.OPLAYS[o].kind === 'run', ok = fits(o, d), st = { down: 1, toGo: 10, yl: 25 }, m = FM.MODEL[o][d], aim = FD_AIM[o + '/' + d] || FD_AIM[o] || [], show = FD_SHOW[o + '/' + d];
    let pick = null, seed = 104729, top = -1e9;
    for (let n = 1; n <= 24; n++) {
      const ro = FM.scoreRead(SIM.readOptions(o, d, n * 104729), st, o, d);
      if (!ro) break; // Screen: kein Read
      // Runs gehen dorthin, wo sie gezeichnet sind. Pässe: der beste freie Receiver oder der, auf den der Text zeigt
      const best = FM.bestOf(ro), x = run && show !== 'td' ? ro.opts.reduce((a, q) => q.aim > a.aim ? q : a) : ok ? best : ro.opts.find(q => q.id === aim[0]) || best;
      const v = run ? x.open : x.pc, score = ok || show === 'short' ? v + (aim.indexOf(x.id) >= 0 ? 0.4 : 0) : -v;
      if (score > top) { top = score; pick = x; seed = n * 104729; }
    }
    let dec;
    if (show === 'td') dec = run ? { type: 'run', yards: 28 } : { type: 'comp', yac: 28 };
    else if (show === 'short') dec = { type: 'comp', yac: 1 };
    else if (run) { const y = FM.runMean(o, d, st, pick); dec = { type: 'run', yards: Math.round(ok ? clamp(y, 4, 9) : clamp(y, 0, 2)) }; }
    else if (!pick) dec = { type: 'comp', yac: ok ? 14 : 1 };
    else if (ok) dec = { type: 'comp', yac: clamp(Math.round(m.yac * FM.yacF(pick.open)), 0, Math.max(0, 23 - pick.depth)) };
    else dec = m.sack >= 0.2 ? { type: 'sack' } : { type: 'inc' };
    return { ok, pick, seed, sim: SIM.buildSim(o, d, dec, show === 'td' ? 72 : 25, Object.assign({ seed }, !pick ? {} : run ? { lane: pick.x } : { target: pick.id })) };
  }
  const RESULT = { 'TOUCHDOWN!': 'Touchdown!', 'SACK!': '', 'INCOMPLETE': 'Incomplete', 'INTERCEPTION!': 'Interception!', 'KEIN RAUMGEWINN': '0 Yards' };
  function simScene(o, d) {
    const dm = demo(o, d), sim = dm.sim, dg = SIM.diagOf(o), SNAP = 0.9, last = sim.frames.length - 1; // kurz stehen lassen: So sieht es vor dem Snap aus
    const at = t => clamp((t - SNAP) / sim.dt, 0, last);
    const pos = (p, t) => { const f = at(t), i = Math.floor(f); return lerp(sim.frames[i].P[p.id], sim.frames[Math.min(i + 1, last)].P[p.id], f - i); };
    const routes = {}, names = []; sim.routes.forEach(r => { routes[r.id] = r; });
    const stop = sim.labelAt, sample = id => { const a = []; for (let i = 0; i <= last && sim.frames[i].t <= stop; i += 3) a.push(sim.frames[i].P[id]); return a; };
    const players = sim.actors.map(a => {
      const start = sim.frames[0].P[a.id], p = { id: a.id, side: a.side, lab: a.lab, role: a.lab, start };
      if (a.side === 'def') { p.spec = {}; p.line = sample(a.id); return p; }
      const spec = dg.paths && dg.paths[a.id], r = routes[a.id];
      if (!spec) return p;
      p.spec = spec;
      if (r && !spec.block) { p.line = r.name === 'RUN' ? sample(a.id) : r.pts; if (r.name) names.push({ id: a.id, text: r.name }); }
      else p.line = [start].concat((spec.path || []).map(w => [start[0] + w[0], start[1] + w[1]]));
      return p;
    });
    const byId = {}; players.forEach(p => { byId[p.id] = p; });
    const ballPos = t => {
      const b = t < SNAP ? { held: 'C' } : sim.frames[Math.round(at(t))].ball;
      if (!b.held) return { p: b.p, air: Math.min(1, (b.air || 0) / 1.6) };
      const h = pos(byId[b.held], t); return { p: [h[0] + 0.55, h[1] + 0.35], air: 0 };
    };
    const air = sim.frames.filter(f => !f.ball.held && !f.ball.ground && f.t > 0.4 && f.t <= stop + 0.05);
    const text = RESULT[sim.label] != null ? RESULT[sim.label] : sim.label.replace('YARDS', 'Yards');
    return { players, pos, ballPos, end: SNAP + sim.end, snap: SNAP, hasBall: true, names, zones: FD_COVER[d].zones, soft: true, ok: dm.ok, pick: dm.pick, sim,
      sack: sim.type === 'sack' ? { at: SNAP + sim.labelAt, pos: t => pos(byId.QB, t) } : null,
      note: text ? { at: SNAP + sim.labelAt, text, bad: !dm.ok } : null,
      passes: sim.type === 'run' || sim.type === 'sack' || air.length < 2 ? [] : [[air[0].ball.p, air[air.length - 1].ball.p]] };
  }
  // Skizze einer Coverage: Wer geht wohin? Aufstellung und Aufgaben wie in der Simulation
  function coverDiagram(n) {
    const D = SIM.defense(n.cover, FD_OFF.gun11, null, false), dp = {}, dg = n.routes ? SIM.diagOf(n.routes) : null;
    Object.keys(D.specs).forEach(id => {
      const s = D.specs[id], [x, d] = D.F[id];
      dp[id] = s.zone ? { path: [[s.zone[0] - x, s.zone[1] - d]] } : s.follow ? { follow: s.follow, off: s.off, lag: s.lag } : { path: s.path, delay: s.delay };
      if (dp[id].path) dp[id].delay = (s.delay || 0) + 0.9;
    });
    const paths = Object.assign({}, dg ? dg.paths : { QB: { path: [[0, -2.2]] } });
    ['LT', 'LG', 'C', 'RG', 'RT'].forEach(id => { if (!paths[id]) paths[id] = { block: true, path: [[0, -1.3]] }; });
    return { off: 'gun11', defF: D.F, snap: 0.9, zones: FD_COVER[n.cover].zones, paths, dpaths: dp, caption: n.caption, offFaint: !dg };
  }

  // ---------- SVG ----------
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  function drawField(svg) {
    svg.innerHTML = '';
    el('rect', { x: 0, y: 0, width: W, height: H, class: 'turf' }, svg);
    // Streifen alle 5 Yards
    for (let d = -10; d < 26; d += 5) if (((d + 10) / 5) % 2 === 0) el('rect', { x: 0, y: Y(d + 5), width: W, height: 5, class: 'stripe' }, svg);
    for (let d = -10; d <= 26; d++) {
      const yd = 25 + d;
      if (yd % 5 === 0) el('line', { x1: 0, x2: W, y1: Y(d), y2: Y(d), class: 'yl' }, svg);
      else {
        [[0.3, 1.2], [W - 1.2, W - 0.3], [23.0, 23.9], [29.4, 30.3]].forEach(([a, b]) => el('line', { x1: a, x2: b, y1: Y(d), y2: Y(d), class: 'hash' }, svg));
      }
      if (yd % 10 === 0 && yd > 0 && yd <= 50) {
        [[6, 90], [W - 6, -90]].forEach(([x, r]) => {
          const t = el('text', { x, y: Y(d), class: 'ydnum', transform: `rotate(${r} ${x} ${Y(d)})` }, svg);
          t.textContent = yd;
        });
      }
    }
    el('line', { x1: 0, x2: W, y1: Y(0), y2: Y(0), class: 'los' }, svg);
    el('line', { x1: 0, x2: W, y1: Y(10), y2: Y(10), class: 'fdl' }, svg);
    const l1 = el('text', { x: W - 0.6, y: Y(0) - 0.4, class: 'linelab los-t' }, svg); l1.textContent = 'Line of Scrimmage';
    const l2 = el('text', { x: W - 0.6, y: Y(10) - 0.4, class: 'linelab fdl-t' }, svg); l2.textContent = 'First Down (+10)';
  }

  let scene = null, svgLayers = null, tNow = 0, playing = false, last = 0, speed = 1, raf = 0, showLines = true;

  function renderScene(sc, caption, faint) {
    const svg = $('#field'), sm = small();
    svg.classList.toggle('sm', sm);
    drawField(svg);
    scene = sc;
    const gZones = el('g', { class: 'zones' + (scene.soft ? ' soft' : '') }, svg);
    (scene.zones || []).forEach(([x, d, rx, rd, lab]) => {
      el('ellipse', { cx: x, cy: Y(d), rx, ry: rd, class: 'zone' }, gZones);
      const t = el('text', { x, y: Y(d) - rd + (sm ? 1.6 : 1.1), class: 'zone-t' }, gZones); t.textContent = lab;
    });
    const gLines = el('g', { class: 'routes' }, svg);
    // Laufwege
    scene.players.forEach(p => {
      const pts = p.line;
      if (!pts || pts.length < 2) return;
      const dStr = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(2) + ' ' + Y(q[1]).toFixed(2)).join(' ');
      const cls = 'route ' + p.side + (p.spec.block ? ' blk' : '') + (p.spec.follow || (scene.soft && p.side === 'def') ? ' follow' : '');
      el('path', { d: dStr, class: cls }, gLines);
      const b = pts[pts.length - 1]; let a = pts[pts.length - 2];
      for (let k = pts.length - 3; k >= 0 && Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5; k--) a = pts[k]; // Richtung am Ende auch bei dichten Punkten
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05) return;
      const ang = Math.atan2(Y(b[1]) - Y(a[1]), b[0] - a[0]);
      if (p.spec.block) {
        const nx = Math.cos(ang + Math.PI / 2) * 0.7, ny = Math.sin(ang + Math.PI / 2) * 0.7;
        el('line', { x1: b[0] - nx, y1: Y(b[1]) - ny, x2: b[0] + nx, y2: Y(b[1]) + ny, class: 'blkbar ' + p.side }, gLines);
      } else if (!(scene.soft && p.side === 'def')) {
        const s = 0.75, x = b[0], y = Y(b[1]);
        const p1 = [x - s * Math.cos(ang - 0.45), y - s * Math.sin(ang - 0.45)], p2 = [x - s * Math.cos(ang + 0.45), y - s * Math.sin(ang + 0.45)];
        el('path', { d: `M${p1[0]} ${p1[1]} L${x} ${y} L${p2[0]} ${p2[1]}`, class: 'arrow ' + p.side }, gLines);
      }
      p.dir = [Math.cos(ang), Math.sin(ang)];
    });
    // Pass-Linien
    (scene.passes || []).forEach(([a, b]) => el('path', { d: `M${a[0]} ${Y(a[1])} L${b[0]} ${Y(b[1])}`, class: 'passline' }, gLines));
    const gNames = el('g', {}, gLines);
    gLines.style.display = showLines ? '' : 'none';

    const gPl = el('g', { class: 'players' }, svg);
    scene.players.forEach(p => {
      const g = el('g', { class: 'pl ' + p.side + (faint && p.side === 'off' ? ' faint' : '') }, gPl);
      el('circle', { r: sm ? 0.97 : 0.82 }, g);
      const t = el('text', { y: sm ? 0.4 : 0.29 }, g); t.textContent = p.lab;
      const ti = el('title', {}, g); ti.textContent = NAMES[p.id] || p.lab;
      p.g = g;
    });
    const ball = el('ellipse', { rx: sm ? 0.62 : 0.5, ry: sm ? 0.4 : 0.32, class: 'ball' }, svg);
    const burst = el('g', { class: 'burst' }, svg);
    el('circle', { r: 2.2 }, burst);
    const bt = el('text', { y: 0.5 }, burst); bt.textContent = 'SACK';
    const note = el('g', { class: 'fnote' + (scene.note && scene.note.bad ? ' bad' : '') }, svg);
    svgLayers = { ball, burst, gLines, gNames, note };
    layoutText();
    $('#caption').innerHTML = caption || '';
    const animated = scene.players.some(p => p.spec);
    $('#controls').hidden = !animated;
    stop(); clearTimeout(renderScene.h);
    tNow = 0; drawAt(0);
    if (animated) renderScene.h = setTimeout(() => { if (!playing && tNow === 0) play(); }, 450);
  }

  // Routen-Namen am Ende der Wege (überdecken sich nicht) und Ergebnis oben in der Mitte
  function layoutText() {
    const sm = small(), fs = sm ? 1.5 : 0.95, { gNames, note } = svgLayers;
    const boxes = scene.hasBall ? [{ x: W / 2 - 9.5, y: Y(1.6), w: 19, h: 4.2 }] : []; // An der Line stehen die Blocker: Dort wäre ein Schild verdeckt
    gNames.innerHTML = ''; note.innerHTML = '';
    (scene.names || []).forEach(({ id, text }) => {
      const p = scene.players.find(q => q.id === id); if (!p || !p.line || !p.dir) return;
      const e = p.line[p.line.length - 1], g = el('g', { class: 'rname' }, gNames), t = el('text', { 'font-size': fs }, g); t.textContent = text;
      const w = (t.getComputedTextLength() || text.length * fs * 0.55) + fs * 0.7, h = fs * 1.4;
      const x = clamp(e[0] + p.dir[0] * (w / 2 + 0.6) - w / 2, 0.3, W - w - 0.3), y0 = clamp(Y(e[1]) + p.dir[1] * (h / 2 + 0.6) - h / 2, 0.3, H - h - 0.3);
      const y = SIM.freeY(x, y0, w, h, boxes, 0.3, H - 0.3);
      g.insertBefore(el('rect', { x, y, width: w, height: h, rx: 0.3 }), t);
      t.setAttribute('x', x + w / 2); t.setAttribute('y', y + h / 2 + fs * 0.34);
    });
    if (!scene.note) return;
    const nf = sm ? 2.1 : 1.5, t = el('text', { 'font-size': nf, x: W / 2, y: 2.9 }, note); t.textContent = scene.note.text;
    const w = (t.getComputedTextLength() || scene.note.text.length * nf * 0.5) + nf;
    note.insertBefore(el('rect', { x: W / 2 - w / 2, y: 2.9 - nf * 1.05, width: w, height: nf * 1.5, rx: 0.4 }), t);
  }

  function drawAt(t) {
    if (!scene) return;
    scene.players.forEach(p => {
      const q = scene.pos(p, t);
      p.g.setAttribute('transform', `translate(${q[0].toFixed(3)} ${Y(q[1]).toFixed(3)})`);
    });
    const b = svgLayers.ball;
    if (scene.hasBall) {
      const bp = scene.ballPos(t);
      const s = 1 + bp.air * 0.7;
      b.setAttribute('transform', `translate(${bp.p[0].toFixed(3)} ${Y(bp.p[1]).toFixed(3)}) scale(${s})`);
      b.style.display = '';
    } else b.style.display = 'none';
    const bu = svgLayers.burst;
    if (scene.sack && t >= scene.sack.at) {
      const q = scene.sack.pos(t);
      bu.setAttribute('transform', `translate(${q[0]} ${Y(q[1]) + 0.2})`);
      bu.style.display = '';
    } else bu.style.display = 'none';
    svgLayers.note.style.display = scene.note && t >= scene.note.at ? '' : 'none';
    const scrub = $('#scrub');
    scrub.value = Math.round((t / scene.end) * 1000);
    $('#time').textContent = t.toFixed(1).replace('.', ',') + ' s';
  }

  function frame(ts) {
    if (!playing) return;
    const dt = last ? Math.min((ts - last) / 1000, 0.25) : 0; last = ts; // nach einem Tab-Wechsel nicht vorspringen
    tNow += dt * speed;
    if (tNow >= scene.end) { tNow = scene.end; drawAt(tNow); stop(); return; }
    drawAt(tNow);
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (!scene) return;
    if (tNow >= scene.end) tNow = 0;
    playing = true; last = 0; $('#playBtn').textContent = '⏸';
    raf = requestAnimationFrame(frame);
  }
  function stop() { playing = false; cancelAnimationFrame(raf); $('#playBtn').textContent = '▶'; }

  // ---------- Baum-Navigation ----------
  const NODES = FD_NODES;
  const parent = {};
  (function () {
    const q = ['o-start', 'd-start'], seen = new Set(q);
    while (q.length) {
      const id = q.shift();
      (NODES[id].choices || []).forEach(c => { if (!seen.has(c.to)) { seen.add(c.to); parent[c.to] = id; q.push(c.to); } });
    }
  })();
  const crumbs = id => { const a = []; let c = id; while (c) { a.unshift(c); c = parent[c]; } return a; };
  const shortTitle = id => NODES[id].crumb || NODES[id].title.replace(/:.*$/, '');

  function block(label, cls, html) { return html ? `<div class="fd-blk ${cls}"><h4>${label}</h4><p>${rich(html)}</p></div>` : ''; }

  // ---------- Leiste unter dem Feld: dasselbe Play gegen andere Coverages (oder umgekehrt) ----------
  const CNAME = { man: 'Man', press: 'Press', c2: 'Cover 2', c3: 'Cover 3', c4: 'Cover 4', blitz: 'Blitz', c0: 'Cover 0', fire: 'Fire Zone', box: '8 in der Box' };
  const PNAME = { iz: 'Inside Zone', oz: 'Outside Zone', power: 'Power', iso: 'Iso', draw: 'Draw', toss20: 'Toss', quick: 'Quick Game', stick: 'Stick', mid: 'Intermediate', mesh: 'Mesh', smash: 'Smash', flood: 'Flood', deep: 'Deep Pass', verts: 'Four Verts', screen: 'Screen', pa: 'Play-Action', pa13: 'PA Shot' };
  let cur = { id: null, key: '' };
  function barOf(n) {
    if (n.forms) return { title: 'Formation antippen', first: null, list: n.forms.map(f => ({ key: f.key, label: f.label })) };
    if (n.only) return null;
    if (n.play) return { title: 'Gegen welche Coverage?', first: n.diagram ? 'Skizze' : null, list: Object.keys(CNAME).map(d => ({ key: d, label: CNAME[d], ok: fits(n.play, d) })) };
    if (n.cover) return { title: 'Welches Play kommt?', first: n.diagram ? 'Skizze' : 'Aufgaben', list: n.vs.map(o => ({ key: o, label: PNAME[o], ok: fits(o, n.cover) })) };
    return null;
  }
  // Szene zu einer Seite zeigen. key = Knopf der Leiste, leer = Einstieg
  function show(id, key) {
    const n = NODES[id], bar = barOf(n);
    const k = !bar ? (n.only ? n.start : '') : bar.list.some(c => c.key === key) ? key : bar.first ? '' : n.start || bar.list[0].key;
    cur = { id, key: k };
    document.querySelectorAll('#vs [data-vs]').forEach(b => { const on = b.dataset.vs === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    if (n.forms) {
      const f = n.forms.find(x => x.key === k);
      return renderScene(buildScene({ off: f.off, defF: SIM.defense('c2', FD_OFF[f.off], null, false).F }), rich(f.x));
    }
    if (k && (n.play || n.cover)) {
      const o = n.play || k, d = n.play ? k : n.cover, sc = simScene(o, d);
      return renderScene(sc, `${sc.ok ? '✅' : '❌'} <b>${SIM.OPLAYS[o].name} gegen ${SIM.DCALLS[d].name}:</b> ${FM.whyOf(o, d).replace(/^(Screen|Draw|Bunch|Cover 0|Cover 3|Fire Zone|Press Man|Man Coverage)( gegen [^:]+)?: ([a-zäöü])?/, (m, a, b, c) => c ? c.toUpperCase() : '')}`);
    }
    const dg = n.diagram || (n.cover ? coverDiagram(n) : { off: 'gun11', def: 'nickel' });
    if (n.play && !dg.names) dg.names = SIM.buildSim(n.play, 'c2', SIM.OPLAYS[n.play].kind === 'run' ? { type: 'run', yards: 4 } : { type: 'inc' }, 25, { seed: 1 }).routes.filter(r => r.name).map(r => ({ id: r.id, text: r.name }));
    renderScene(buildScene(dg), rich(dg.caption || ''), dg.offFaint);
  }
  function barHTML(bar) {
    const chip = (key, label, ok) => `<button type="button" class="fd-chip" data-vs="${key}">${ok == null ? '' : ok ? '<i>✅</i>' : '<i>❌</i>'}${label}</button>`;
    return `<h4>${bar.title}</h4><div class="fd-chips">${bar.first ? chip('', '📋 ' + bar.first) : ''}${bar.list.map(c => chip(c.key, c.label, c.ok)).join('')}</div>${bar.list[0].ok == null ? '' : `<p>✅ klappt oft · ❌ hat es schwer (1st & 10). <a href="#/matrix">Alle im Überblick</a></p>`}`;
  }

  // Überblick: Wie viele greifen an, decken kurz, stehen tief?
  function coverTable() {
    const row = d => `<tr><th scope="row"><a href="#/${FD_COVER[d].node}">${SIM.DCALLS[d].name.replace(' (Quarters)', '')}</a></th>${FD_COVER[d].n.map((v, i) => `<td${i === 2 ? ' class="deep"' : ''}>${v}</td>`).join('')}</tr>`;
    return `<table class="fd-cov"><thead><tr><th></th><th>greifen an</th><th>decken kurz</th><th>stehen tief</th></tr></thead><tbody>${['c0', 'man', 'press', 'blitz', 'c2', 'c3', 'fire', 'c4'].map(row).join('')}</tbody></table>`;
  }
  // Spickzettel: jedes Play gegen jede Coverage
  function matrixHTML() {
    const ds = Object.keys(CNAME), row = o => {
      const node = SIM.OPLAYS[o].node;
      return `<tr><th scope="row"><a href="#/${node}">${PNAME[o]}</a></th>${ds.map(d => { const ok = fits(o, d), t = `${PNAME[o]} gegen ${CNAME[d]}: ${ok ? 'klappt oft' : 'hat es schwer'}`; return `<td><a class="${ok ? 'ok' : 'no'}" href="#/${node}/${d}" title="${t}" aria-label="${t}">${ok ? '✓' : '✕'}</a></td>`; }).join('')}</tr>`;
    };
    const grp = (name, os) => `<tbody><tr class="grp"><th colspan="10">${name}</th></tr>${os.map(row).join('')}</tbody>`;
    return `<table class="fd-mx"><thead><tr><th></th>${ds.map(d => `<th scope="col"><a href="#/${FD_COVER[d].node}"><span>${CNAME[d]}</span></a></th>`).join('')}</tr></thead>
      ${grp('Run', ['iz', 'oz', 'power', 'iso', 'draw', 'toss20'])}${grp('Pass', ['quick', 'stick', 'mid', 'mesh', 'smash', 'flood', 'deep', 'verts', 'screen', 'pa', 'pa13'])}</table>
      <p class="fd-mxnote"><b class="ok">✓</b> klappt oft · <b class="no">✕</b> hat es schwer. Faustregeln aus dem Modell von First Down: Auch ein guter Call geht mal schief.</p>`;
  }

  function render(id, key) {
    const n = NODES[id] || NODES['o-start'];
    if (!NODES[id]) id = 'o-start';
    document.body.dataset.side = n.side;
    document.body.classList.toggle('fd-wide', !!n.wide);
    document.querySelectorAll('[data-side-btn]').forEach(b => b.classList.toggle('on', b.dataset.sideBtn === n.side));
    $('#crumbs').innerHTML = crumbs(id).map((c, i, a) => i === a.length - 1
      ? `<span class="on">${esc(shortTitle(c))}</span>` : `<a href="#/${c}">${esc(shortTitle(c))}</a>`).join('<i>›</i>');
    const seeLab = n.side === 'off' ? '🛡️ Was sieht die Defense dabei?' : '🏈 Was macht die Offense dagegen?';
    $('#card').innerHTML = `
      <div class="fd-kicker">${esc(n.kicker || '')}</div>
      <h1>${esc(n.title)}</h1>
      <p class="fd-text">${rich(n.text)}</p>
      ${n.matrix ? matrixHTML() : ''}
      ${n.table === 'cover' ? coverTable() : ''}
      ${n.list ? `<ul class="fd-list">${n.list.map(l => `<li>${rich(l)}</li>`).join('')}</ul>` : ''}
      ${block('Wer macht was?', 'who', n.who)}
      ${block('Warum?', 'why', n.why)}
      ${block('Risiko', 'risk', n.risk)}
      ${n.example ? `<div class="fd-ex"><h4>🐻 vs 🦁 Beispiel aus 2026 <small>${esc(FD_STAND)}</small></h4><p>${rich(n.example)}</p></div>` : ''}
      ${n.nfl ? `<div class="fd-ex"><h4>🏈 Aus der NFL</h4><p>${rich(n.nfl)}</p></div>` : ''}
      ${n.result ? `<p class="fd-result">📏 ${rich(n.result)}</p>` : ''}
      ${n.ask ? `<p class="fd-ask">${rich(n.ask)}</p>` : ''}
      <div class="fd-choices">${(n.choices || []).map(c => `
        <a class="fd-choice${c.ghost ? ' ghost' : ''}${parent[c.to] === id ? ' fwd' : ''}" href="#/${c.to}"><b>${esc(c.label)}</b><span>${esc(c.sub || '')}</span></a>`).join('')}
      </div>
      ${n.see ? `<a class="fd-see" href="#/${n.see}">${seeLab}</a>` : ''}
      ${id === 'o-start' || id === 'd-start' ? '<div><a class="fd-cta" href="karriere.html">🏆 Karriere starten</a><a class="fd-cta" href="spiel.html#/spiel">🎮 NFL-Woche</a><a class="fd-cta" href="spiel.html#/quiz">❔ Quiz</a></div>' : ''}`;
    const bar = barOf(n), vs = $('#vs');
    vs.hidden = !bar; vs.innerHTML = bar ? barHTML(bar) : '';
    if (n.wide) { stop(); clearTimeout(renderScene.h); scene = null; cur = { id, key: '' }; } else show(id, key);
    if (window.innerWidth < 900) window.scrollTo({ top: 0 });
  }
  function route() { const [id, key] = location.hash.replace(/^#\/?/, '').split('/'); render(id || 'o-start', key); }

  // ---------- Glossar-Liste ----------
  function renderGlossary() {
    const keys = Object.keys(GL).sort((a, b) => a.localeCompare(b, 'de'));
    $('#glossary').innerHTML = keys.map(k => `<div><dt>${esc(k)}</dt><dd>${esc(GL[k])}</dd></div>`).join('');
  }

  // ---------- Tooltips (Hover + Tippen) ----------
  const tip = $('#tip');
  function showTip(t) {
    tip.textContent = t.dataset.tip; tip.hidden = false;
    const r = t.getBoundingClientRect(), tw = Math.min(320, window.innerWidth - 20);
    tip.style.maxWidth = tw + 'px';
    const left = clamp(r.left + r.width / 2 - tw / 2, 10, window.innerWidth - tw - 10);
    tip.style.left = left + 'px';
    const th = tip.offsetHeight;
    tip.style.top = (r.top - th - 8 > 0 ? r.top - th - 8 : r.bottom + 8) + window.scrollY + 'px';
  }
  document.addEventListener('mouseover', e => { const t = e.target.closest('.term'); if (t) showTip(t); });
  document.addEventListener('mouseout', e => { if (e.target.closest('.term')) tip.hidden = true; });
  document.addEventListener('focusin', e => { const t = e.target.closest('.term'); if (t) showTip(t); });
  document.addEventListener('focusout', e => { if (e.target.closest('.term')) tip.hidden = true; });
  document.addEventListener('click', e => { const t = e.target.closest('.term'); if (t) { showTip(t); e.preventDefault(); } else if (!e.target.closest('#tip')) tip.hidden = true; });

  // ---------- Bedienung ----------
  $('#playBtn').addEventListener('click', () => playing ? stop() : play());
  $('#restartBtn').addEventListener('click', () => { stop(); tNow = 0; drawAt(0); play(); });
  $('#scrub').addEventListener('input', e => { stop(); tNow = (e.target.value / 1000) * scene.end; drawAt(tNow); });
  document.querySelectorAll('[data-speed]').forEach(b => b.addEventListener('click', () => {
    speed = +b.dataset.speed; document.querySelectorAll('[data-speed]').forEach(x => x.classList.toggle('on', x === b));
  }));
  $('#linesBtn').addEventListener('click', e => {
    showLines = !showLines; e.currentTarget.classList.toggle('on', showLines);
    if (svgLayers) svgLayers.gLines.style.display = showLines ? '' : 'none';
  });
  document.querySelectorAll('[data-side-btn]').forEach(b => b.addEventListener('click', () => {
    const n = NODES[cur.id], want = b.dataset.sideBtn;
    if (n && n.side === want) return;
    location.hash = '#/' + (n && n.see && NODES[n.see].side === want ? n.see : want === 'off' ? 'o-start' : 'd-start');
  }));
  // Leiste: Knopf merken wir uns in der Adresse, damit „Link kopieren“ genau dieses Bild teilt
  $('#vs').addEventListener('click', e => {
    const b = e.target.closest('[data-vs]'); if (!b) return;
    show(cur.id, b.dataset.vs); history.replaceState(null, '', '#/' + cur.id + (b.dataset.vs ? '/' + b.dataset.vs : ''));
  });
  $('#copyBtn').addEventListener('click', () => {
    const url = location.href;
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Link kopiert'), () => toast(url));
  });
  function toast(t) { const n = $('#toast'); n.textContent = t; n.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => { n.hidden = true; }, 1800); }
  document.addEventListener('keydown', e => { if (e.code === 'Space' && !/^(INPUT|TEXTAREA|SELECT|BUTTON|A|SUMMARY)$/.test(document.activeElement.tagName)) { e.preventDefault(); playing ? stop() : play(); } });

  window.addEventListener('hashchange', route);
  let wasSmall = small();
  window.addEventListener('resize', () => { if (small() !== wasSmall) { wasSmall = small(); if (scene) show(cur.id, cur.key); } }); // Drehen: Schriftgröße im Feld neu setzen
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (scene) layoutText(); });
  renderGlossary();
  route();
  window.__fd = { buildScene, simScene, demo, show, fits, get scene() { return scene; } };
})();
