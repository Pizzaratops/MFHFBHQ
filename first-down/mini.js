// ============================================================
//  FIRST DOWN — kleine Bilder der Plays und Coverages (Call-Karten, Auswahl im Lernbereich)
// ============================================================
//  FDMINI.play('smash') und FDMINI.cover('c3') liefern fertiges SVG als Text (Farben in fd.css unter „Mini-Bilder“),
//  FDMINI.card('o', 'smash') den ganzen Knopf für ein Call-Menü. Gelb = wohin der Ball meistens geht.
//  Gezeichnet wird aus denselben Daten wie im Feld: Laufwege aus tree.js/playbook.js, Aufgaben aus FDSIM.defense.
//  Lädt nach sim.js. Koordinaten wie überall: x = Yards von links, d = Yards vor (+) der Line of Scrimmage.
// ============================================================
(function () {
  'use strict';
  const S = window.FDSIM, MID = 26.65, memo = {}, OL = ['T', 'G', 'C'];
  const n = v => Math.round(v * 10) / 10;
  const line = a => 'M' + a.map(p => n(p[0]) + ' ' + n(-p[1])).join('L');
  const dot = (x, d, r, cls) => `<circle cx="${n(x)}" cy="${n(-d)}" r="${r}" class="${cls}"/>`;
  // Lange Routen am oberen Rand abschneiden, damit die Pfeilspitze im Bild bleibt
  function cut(a, top) {
    if (a.hook) return a;
    const out = [a[0]];
    for (let i = 1; i < a.length; i++) {
      const p = a[i - 1], q = a[i];
      if (q[1] > top) { if (p[1] < top) out.push([p[0] + (q[0] - p[0]) * (top - p[1]) / (q[1] - p[1]), top]); break; }
      out.push(q);
    }
    return out;
  }
  // Hitch und Comeback: Der letzte Schritt zurück ist im kleinen Bild kaum zu sehen, deshalb ein deutlicher Haken
  function hook(a) {
    const b = a[a.length - 1], c = a[a.length - 2]; if (!c || b[1] >= c[1] || Math.hypot(b[0] - c[0], b[1] - c[1]) > 3.4) return a;
    return Object.assign(a.slice(0, -1).concat([[c[0] + (b[0] < c[0] ? -2.6 : 2.6), c[1] - 2.6]]), { hook: true });
  }
  function arrow(a, cls, s) {
    const b = a[a.length - 1], c = a[a.length - 2]; if (!c) return ''; if (a.hook) s *= 0.8;
    const g = Math.atan2(-b[1] + c[1], b[0] - c[0]), h = k => [b[0] - s * Math.cos(g + k), b[1] + s * Math.sin(g + k)];
    return `<path d="${line(a)}" class="${cls}"/><path d="${line([h(-0.6), b, h(0.6)])}" class="${cls}"/>`;
  }
  const wrap = (x, top, w, h, body) => `<svg class="fd-mini" viewBox="${n(x)} ${n(-top)} ${n(w)} ${n(h)}" aria-hidden="true" focusable="false"><rect x="${n(x)}" y="${n(-top)}" width="${n(w)}" height="${n(h)}" class="m-turf"/>${body}</svg>`;

  function play(o) {
    if (memo[o]) return memo[o];
    const P = S.OPLAYS[o], dg = S.diagOf(o), F = FD_OFF[dg.off], run = P.kind === 'run', ball = dg.ball || [], hand = ball.find(b => b[0] === 'hand'), pass = ball.find(b => b[0] === 'pass'), fake = ball.some(b => b[0] === 'fake');
    const x = run ? 8.6 : 0, w = run ? 36 : 53.3, top = run ? 9.6 : 19.4, h = run ? 18 : 26.6, r = run ? 0.85 : 1.15, tip = run ? 1.5 : 2.1;
    const way = id => { const s = dg.paths[id], [a, b] = F[id]; return [[a, b]].concat(s.path.map(q => [a + q[0], b + q[1]])); };
    let back = `<path d="M${x} 0h${w}" class="m-los"/>` + (run ? '' : `<path d="M0 -10h${w}" class="m-fd"/>`), lines = '', main = '', dots = '';
    Object.keys(F).forEach(id => {
      const [a, b, lab] = F[id], s = (dg.paths || {})[id], ol = OL.indexOf(lab) >= 0; dots += dot(a, b, ol ? r * 0.8 : r, ol ? 'm-ol' : 'm-off');
      if (!s || !s.path || !s.path.length || lab === 'QB') return;
      if (run && lab === 'WR') return; // Receiver blocken nur außen
      const p = cut(hook(way(id)), top - 1), e = s.path[s.path.length - 1], far = Math.hypot(e[0], e[1]);
      if ((hand && id === hand[1]) || (run && !hand && lab === 'HB')) main += arrow(p, 'm-run', tip * 1.25);
      else if (pass && id === pass[1]) main += arrow(p, 'm-main', tip);
      else if (s.block) { if (far > 2.4) lines += arrow(p, 'm-blk', tip * 0.8); else if (run) lines += `<path d="${line(p)}" class="m-blk"/>`; }
      else if (fake && lab === 'HB') lines += arrow(p, 'm-fake', tip * 0.8);
      else lines += arrow(p, 'm-r', tip);
    });
    return (memo[o] = wrap(x, top, w, h, back + lines + main + dots));
  }

  function cover(d) {
    const key = 'd:' + d; if (memo[key]) return memo[key];
    const F = FD_OFF.gun11, D = S.defense(d, F, null, false), top = 22.4, h = 29; let zones = '', lines = '', dots = '', off = '';
    Object.keys(F).forEach(id => { const [a, b, lab] = F[id]; off += dot(a, b, OL.indexOf(lab) >= 0 ? 0.9 : 1.15, 'm-dim'); });
    Object.keys(D.F).forEach(id => {
      const [a, b, lab] = D.F[id], s = D.specs[id] || {}, z = s.zone, dl = lab === 'DE' || lab === 'DT';
      if (z) {
        const rx = z[3] ? Math.min(z[2], d === 'c2' ? 11.5 : 9) * (d === 'c4' ? 0.85 : 0.9) : d === 'c3' || d === 'c2' ? 4.7 : 5.4, x = Math.max(rx + 0.4, Math.min(53.3 - rx - 0.4, z[0]));
        zones += `<ellipse cx="${n(x)}" cy="${n(-z[1])}" rx="${n(rx)}" ry="${z[3] ? 4.3 : 2.9}" class="m-z"/>`; dots += dot(z[0], z[1], 1.25, 'm-def');
        return;
      }
      if (s.follow) { const t = F[s.follow]; lines += `<path d="${line([[a, b], [t[0], t[1]]])}" class="m-man"/>` + `<circle cx="${n(t[0])}" cy="${n(-t[1])}" r="1.9" class="m-ring"/>`; }
      else if (!dl && s.rush) lines += arrow([[a, b], [a + (MID - a) * 0.7, -4.4]], 'm-blitz', 2);
      dots += dot(a, b, dl ? 1 : 1.25, 'm-def');
    });
    return (memo[key] = wrap(0, top, 53.3, h, `<path d="M0 0h53.3" class="m-los"/>` + zones + off + lines + dots));
  }

  // Knopf für ein Call-Menü: Bild, Name, ein Satz (am Handy nur Bild und Name)
  function card(attr, k, sub) {
    const isPlay = !!S.OPLAYS[k], x = (isPlay ? S.OPLAYS : S.DCALLS)[k];
    return `<button class="g-call pic" data-${attr}="${k}" title="${x.short}">${isPlay ? play(k) : cover(k)}<b><i>${x.icon}</i> ${x.name}</b><span>${sub || x.short}</span></button>`;
  }

  window.FDMINI = { play, cover, card };
})();
