// ============================================================
//  Season Wrapped für 9-Cat-Ligen (League History → 🎁 Wrapped), 28.12.2026
// ============================================================
//  Gegenstück zu tools/nfl-wrapped.js, gleiche Karten-Optik (css/wrapped.css) und Bausteine (nflWrapped.bits).
//  Modell und Maße (Stärke, Glück, Extra-Kategorien): tools/nba-archive.js, dort steht auch, wie sie gerechnet sind.
//  Regeln: Saisonkarten zählen die Hauptrunde. Direkter Vergleich und „Alle Saisons“ zählen Playoffs mit,
//          Platzierungsspiele nirgends. Steht so auch auf den Karten.
//  Link:   #/<liga>/leaguehistory/wrapped/<2025-26|alle>/<team-id>
//  Prüfen: node scripts/check-nba-wrapped.js
// ============================================================

window.MFHFB = window.MFHFB || {};
MFHFB.nbaWrapped = (function () {
  const AR = MFHFB.nbaArchive, { sum, avg, sd, max, min, de, plus, rec, pct, cap, mal, plural, rankOf, last, ini, card, tiles, row, ranks, fact, facts } = MFHFB.nflWrapped.bits;
  const { CATS, CNAME, lab, keyOfYear, tally, hair, catFmt, lineTxt } = AR;
  const e = s => MFHFB.ui.esc(s), N = () => MFHFB.nba;
  const photo = (p, cls = '') => `<span class="wr-ph ${cls}"><i>${e(ini(p.name))}</i>${p.id > 0 ? `<img src="https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/${p.id}.png&amp;w=220&amp;h=160" alt="" loading="lazy" crossorigin="anonymous">` : ''}</span>`;
  const ava = (f, cls = '') => `<span class="wr-av wr-ini ${cls}" style="border-color:${e(f.color)}" aria-hidden="true">${e(N().initials(f.label))}</span>`;
  const meta = p => [p.pos, p.nba].filter(Boolean).join(' · ');
  const wk = (g, year) => `${year ? lab(g.y) + ' ' : ''}${g.kind === 'po' ? `Playoffs W${g.w}` : year ? `W${g.w}` : `Woche ${g.w}`}`;
  const score = g => `${g.cw}:${g.cl}${g.ct ? ` (${g.ct} remis)` : ''}`;
  const EK = 'Extra-Kategorien';

  // ---------- Saison: was das Wrapped über das Modell hinaus braucht ----------
  const done = new WeakMap();
  function season(m, V, y) {
    const Y = m.seasons[y]; if (done.has(Y)) return done.get(Y);
    const v = V[y], W = { Y, v, y };
    done.set(Y, W);
    const tr = AR.trades(Y);
    Y.teams.forEach(t => {
      t.sd = sd(t.reg.map(g => g.x)); t.best = max(t.reg, g => g.x); t.worst = min(t.reg, g => g.x);
      const run = r => { let c = 0, b = 0; t.reg.forEach(g => { c = g.res === r ? c + 1 : 0; b = Math.max(b, c); }); return b; };
      t.winRun = run('w'); t.lossRun = run('l'); t.close = t.reg.filter(g => Math.abs(g.d) <= 1); t.smash = t.reg.filter(g => g.cw >= 8); t.crash = t.reg.filter(g => g.cl >= 8);
      const h = Math.floor(t.reg.length / 2), half = l => ({ w: sum(l.map(g => g.cw)), l: sum(l.map(g => g.cl)), t: sum(l.map(g => g.ct)) }); t.h1 = half(t.reg.slice(0, h)); t.h2 = half(t.reg.slice(h));
      t.players = Object.values(v.own[t.tid] || {}).map(p => ({ ...p, ...v.player(p.id) })).sort((a, b) => b.v - a.v); t.mvp = t.players[0];
      t.tops = t.reg.map(g => { const p = max(((v.W[g.w] || {})[t.tid] || []), x => x.v); return p && { g, p: v.player(p.id), v: p.v, r: p.r }; }).filter(Boolean);
      const D = Object.entries(v.D).filter(([w]) => +w <= Y.reg).map(([w, o]) => o[t.tid]).filter(Boolean); t.gp = sum(D.map(x => x[0])); t.sat = sum(D.map(x => x[1])); t.td = sum(D.map(x => x[2]));
      t.adds = AR.adds(Y, t.tid); t.trades = tr.filter(x => x.ids.includes(t.tid)).map(x => AR.tradeNet(Y, v, x, t.tid)); t.moves = t.adds.length + t.trades.length; t.pick = AR.pickups(Y, v, t.tid);
      t.nba = {}; t.players.forEach(p => { if (p.nba && p.nba !== 'FA') t.nba[p.nba] = (t.nba[p.nba] || 0) + p.gp; });
      t.crank = CATS.map((_, i) => rankOf(Y.teams, x => pct(x.cat[i]), t)); t.hair = sum(t.reg.map(g => hair(g).length));
      t.share = t.players.length ? t.mvp.v / Math.max(1, sum(t.players.filter(p => p.v > 0).map(p => p.v))) : 0;
    });
    W.trades = tr; W.draft = AR.draftOf(Y, v); W.awards = awards(Y);
    return W;
  }

  // Jahrbuch: jedes Team bekommt genau einen Titel, und zwar den, der es am stärksten von der Liga abhebt
  const AW = [
    ['😬', 'Nervenbündel', t => t.close.length, t => plural(t.close.length, 'enges Duell', 'enge Duelle'), t => `${plural(t.close.length, 'Duell', 'Duelle')} mit höchstens einer Kategorie Unterschied. Schlecht für den Blutdruck.`, t => t.close.length > 2],
    ['🔥', 'Lauf seines Lebens', t => t.winRun, t => `${t.winRun} Siege in Folge`, t => `${t.winRun} gewonnene Duelle am Stück, da wollte niemand gegen dieses Team spielen.`, t => t.winRun > 3],
    ['💼', 'Dealmaker', t => t.trades.length, t => plural(t.trades.length, 'Trade', 'Trades'), t => `${plural(t.trades.length, 'Trade', 'Trades')} in einer Saison. Das Telefon stand nie still.`, t => t.trades.length > 1],
    ['😴', 'Autopilot', t => -t.moves, t => (t.moves ? `Nur ${plural(t.moves, 'Move', 'Moves')}` : 'Kein einziger Move'), t => `${t.moves ? `Nur ${plural(t.moves, 'Kaderbewegung', 'Kaderbewegungen')}` : 'Keine einzige Kaderbewegung'} in der ganzen Saison. Läuft auch so.`, () => true],
    ['🎸', 'Ein-Mann-Show', t => t.share, t => `${de(t.share * 100, 0)} % von ${last(t.mvp.name)}`, t => `${de(t.share * 100, 0)} % des gesamten Mehrwerts kamen von ${t.mvp.name}.`, t => !!t.mvp],
    ['🌅', 'Spätzünder', t => pct(t.h2) - pct(t.h1), t => `Erst ${rec(t.h1)}, dann ${rec(t.h2)}`, t => `Erste Hälfte ${rec(t.h1)}, zweite Hälfte ${rec(t.h2)}.`, t => pct(t.h2) - pct(t.h1) > 0.08],
    ['🐇', 'Frühstarter', t => pct(t.h1) - pct(t.h2), t => `Erst ${rec(t.h1)}, dann ${rec(t.h2)}`, t => `Stark losgelaufen mit ${rec(t.h1)}, danach ${rec(t.h2)}.`, t => pct(t.h1) - pct(t.h2) > 0.08],
    ['🚪', 'Drehtür', t => t.players.length, t => `${t.players.length} verschiedene Spieler`, t => `${t.players.length} verschiedene Spieler kamen zum Einsatz.`, () => true],
    ['🎢', 'Achterbahn', t => t.sd, t => `Stärke ${de(t.worst.x)} bis ${de(t.best.x)}`, t => `Alles dabei: mal ${de(t.worst.x)}, mal ${de(t.best.x)} Kategorien gegen den Rest der Liga.`, () => true],
    ['⏱️', 'Metronom', t => -t.sd, t => `±${de(t.sd)} Kategorien Schwankung`, t => `Woche für Woche fast gleich: nur ±${de(t.sd)} Kategorien Schwankung.`, () => true],
    ['🤕', 'Crashtest-Dummy', t => t.crash.length, t => plural(t.crash.length, 'Klatsche', 'Klatschen'), t => `${plural(t.crash.length, 'Duell', 'Duelle')} mit acht oder neun verlorenen Kategorien.`, t => t.crash.length > 1],
    ['🧹', 'Abrissbirne', t => t.smash.length, t => plural(t.smash.length, 'Kantersieg', 'Kantersiege'), t => `${plural(t.smash.length, 'Duell', 'Duelle')} mit acht oder neun gewonnenen Kategorien.`, t => t.smash.length > 1],
    ['📉', 'Freier Fall', t => t.lossRun, t => `${t.lossRun} Pleiten in Folge`, t => `${t.lossRun} verlorene Duelle am Stück. Tief durchatmen.`, t => t.lossRun > 3],
    ['🍀', 'Glückspilz', t => t.luck, t => `${plus(t.luck)} Kategorien durch Glück`, t => `Der Spielplan meinte es gut: ${de(t.luck)} Kategorien mehr, als die Stats verdient hätten.`, t => t.luck > 2],
    ['🌧️', 'Pechvogel', t => -t.luck, t => `${plus(t.luck)} Kategorien durch Pech`, t => `Der Spielplan meinte es schlecht: ${de(-t.luck)} Kategorien weniger, als die Stats verdient hätten.`, t => t.luck < -2],
    ['🚀', 'Dampfwalze', t => t.x, t => `Ø ${de(t.x)} Kategorien gegen alle`, t => `Im Schnitt ${de(t.x)} von 9 Kategorien gegen jeden Gegner der Liga.`, t => t.x > 4.5],
    ['🏃', 'Dauerläufer', t => t.gp / t.reg.length, t => `${de(t.gp / t.reg.length)} Spiele pro Woche`, t => `${de(t.gp / t.reg.length)} gewertete Spiele pro Woche. Hier blieb kein Platz leer.`, () => true],
    ['🪑', 'Warme Bank', t => t.sat, t => `${t.sat} Spiele auf der Bank`, t => `${t.sat} Spiele verfielen auf der Bank. Luxusproblem oder Schlafmütze?`, t => t.sat > 10],
    ['🛒', 'Schnäppchenjäger', t => t.adds.length, t => plural(t.adds.length, 'Waiver-Move', 'Waiver-Moves'), t => `${plural(t.adds.length, 'Spieler', 'Spieler')} vom Waiver geholt.`, t => t.adds.length > 5],
    ['🎩', 'Zauberer', t => t.td, t => plural(t.td, 'Triple-Double', 'Triple-Doubles'), t => `${plural(t.td, 'Triple-Double', 'Triple-Doubles')} in der Aufstellung.`, t => t.td > 2],
    ['💇', 'Um Haaresbreite', t => t.hair, t => plural(t.hair, 'Kategorie knapp verpasst', 'Kategorien knapp verpasst'), t => `${plural(t.hair, 'Kategorie ging', 'Kategorien gingen')} um einen einzigen Zähler verloren.`, t => t.hair > 2],
    ['🌱', 'Aufbaujahr', t => -t.x, t => `Bilanz ${rec(t.rec)}`, t => `${rec(t.rec)}. Der nächste Draft wird dafür umso schöner.`, t => t.x < 4.5],
    ...CATS.map((c, i) => [['🎯', '🧲', '🅰️', '🧤', '🚫', '👌', '🏹', '🎰', '🧊'][i], ['Punktelieferant', 'Rebound-Magnet', 'Vorlagenkönig', 'Taschendieb', 'Blockwart', 'Dreierregen', 'Treffsicher', 'Bank an der Linie', 'Sichere Hände'][i], t => pct(t.cat[i]) * 1.1, t => `${de(pct(t.cat[i]) * 100, 0)} % in ${c}`, t => `${CNAME[c]} gewonnen in ${de(pct(t.cat[i]) * 100, 0)} % aller Duelle.`, t => pct(t.cat[i]) > 0.7]),
  ];
  function awards(Y) {
    const c = [];
    AW.forEach((a, i) => { const v = Y.teams.map(a[2]), m = avg(v), s = sd(v) || 1; Y.teams.forEach((t, k) => { if (!t.empty && a[5](t)) c.push({ t, i, z: (v[k] - m) / s }); }); });
    c.sort((a, b) => b.z - a.z);
    const out = {}, used = new Set();
    c.forEach(x => { if (out[x.t.tid] || used.has(x.i)) return; used.add(x.i); const a = AW[x.i]; out[x.t.tid] = { icon: a[0], name: a[1], short: a[3](x.t), text: a[4](x.t) }; });
    Y.teams.filter(t => t.empty).forEach(t => { out[t.tid] = { icon: '👻', name: 'Geisterteam', short: 'Nie ein Spieler im Kader', text: 'Stand in der Tabelle, hatte aber die ganze Saison keinen Spieler.' }; });
    Y.teams.forEach(t => { if (!out[t.tid]) out[t.tid] = { icon: '🏀', name: 'Teamplayer', short: `Bilanz ${rec(t.rec)}`, text: 'Hat die Liga am Laufen gehalten.' }; });
    return out;
  }

  // ---------- Saisonkarten ----------
  const five = l => `<div class="wr-five">${[3, 1, 0, 2, 4].map(i => l[i]).filter(Boolean).map(p => photo(p, p === l[0] ? 'big' : l.indexOf(p) < 3 ? 'mid' : '')).join('')}</div>`;
  function cHero(W, t) {
    const { Y } = W, aw = W.awards[t.tid], n = Y.n, fin = t.final === 1 ? ' · 🏆 Champion' : t.final ? ` · Endplatz ${t.final}` : '';
    return card('c-cyan wr-hero', `${t.name} · Season Wrapped ${Y.lab}`, `${Y.lab} Season Wrapped${Y.regDone ? '' : ` · Stand Woche ${Y.played}`}`, `${rec(t.rec)} und Platz ${t.seed}`, `
      <div class="wr-who">${ava(t.f)}<div><b>${e(t.name)}</b><small>Kategorien der Hauptrunde, ${rec(t.mu)} in Matchups${fin}</small></div></div>
      ${five(t.players)}
      <div class="wr-type"><span class="wr-emo" aria-hidden="true">${aw.icon}</span><small>Saison-Typ</small><b>${aw.name}</b><p>${e(aw.text)}</p></div>
      ${t.empty ? '' : tiles([[t.rec.w, 'Kategorien'], [`${t.best.cw}:${t.best.cl}`, `Stärkste Woche · W${t.best.w}`], [t.winRun, 'Siege in Folge']])}
      ${t.empty ? '' : `<div class="wr-sub">Rang von ${n}</div>`}
      ${t.empty ? '' : ranks([['Stärke', rankOf(Y.teams, x => x.x, t), 'Kategorien im Schnitt gegen alle anderen Teams'], ['Glück', rankOf(Y.teams, x => x.luck, t), 'Echte minus erwartete Kategorien'], ['Konstanz', rankOf(Y.teams, x => -x.sd, t), 'Kleinste Schwankung der Wochenstärke'], ['Gewertete Spiele', rankOf(Y.teams, x => x.gp, t), 'Spiele in der aktiven Aufstellung'], ...(Y.rebuilt ? [] : [['Kaderbewegungen', rankOf(Y.teams, x => x.moves, t), 'Waiver und Trades']])], n)}`,
    t.empty ? 'Die gewonnenen Kategorien sind Ballverluste: Wer nicht spielt, verliert keinen Ball.' : `Nach Stats verdient: ${de(t.rec.w + t.rec.t / 2 - t.luck)} Kategorien. Geholt: ${de(t.rec.w + t.rec.t / 2)}.${Y.rebuilt ? ' ESPN hat diese Saison nie gewertet, alles ist aus den Spielerstats nachgerechnet.' : ''}`);
  }
  function cCourse(W, t) {
    const { Y } = W, G = t.games, tops = t.reg.filter(g => g.rank === 1).length, lows = t.reg.filter(g => g.rank === g.n).length;
    const po = t.po.length ? `<div class="wr-sub">Playoffs</div>${t.po.map(g => row(ava(g.op.f, 's'), g.res === 'w' ? 'Weiter' : g.res === 'l' ? 'Verloren' : 'Unentschieden', e(g.op.name), `Woche ${g.w}`, `${g.cw}:${g.cl}`, g.ct ? `${g.ct} remis` : '', g.res === 'w' ? 'up' : 'down')).join('')}` : '';
    return card('c-blue', `${t.name} · Saisonverlauf ${Y.lab}`, 'Woche für Woche', tops ? `${cap(mal(tops))} das stärkste Team der Woche` : `Beste Woche: Platz ${min(t.reg, g => g.rank).rank} von ${t.reg[0].n}`, `
      <div class="wr-bars" style="--n:${G.length}">${G.map(g => `<div class="${g.res}${g.kind === 'po' ? ' po' : ''}" title="Woche ${g.w}: ${score(g)} gegen ${e(g.op.name)}"><span><small>${g.cw}</small><i style="height:${Math.max(2, Math.round(g.cw / 9 * 110))}px"></i><u style="bottom:${Math.round(g.cl / 9 * 110)}px"></u></span><em>${g.w}</em></div>`).join('')}</div>
      <div class="wr-leg"><span class="w">Sieg</span><span class="l">Niederlage</span><span class="o">Kategorien des Gegners</span></div>${po}`,
    `Balken = gewonnene Kategorien. ${cap(mal(tops))} Wochenbester, ${mal(lows)} Wochenletzter nach Stärke.`);
  }
  function cTops(W, t) {
    if (!t.tops.length) return '';
    const c = {}; t.tops.forEach(x => { c[x.p.id] = (c[x.p.id] || 0) + 1; }); const id = max(Object.keys(c), k => c[k] * 1000 + (t.players.find(p => p.id === +k) || { v: 0 }).v), hi = max(t.tops, x => x.v);
    return card('c-orange', `${t.name} · Bester Spieler jeder Woche ${W.Y.lab}`, 'Der Beste jeder Woche', `${e(last(W.v.player(id).name))} führte das Team ${mal(c[id])} an`, `
      <div class="wr-grid4">${t.tops.map(x => `<div title="${e(x.p.name)}: ${lineTxt(x.r.slice(1))}">${photo(x.p, x.g.res === 'w' ? 'win' : x.g.res === 'l' ? 'loss' : '')}<b class="${x === hi ? 'hot' : ''}">${plus(x.v)}</b><small>${e(last(x.p.name))}</small><small>Woche ${x.g.w}</small></div>`).join('')}</div>`, `Zahl = ${EK}: so viel mehr als ein typischer Waiver-Spieler. Grüner Ring: Duell gewonnen, roter: verloren.`);
  }
  const bars = (l, on) => { const hi = Math.max(0.1, l[0].v); return `<div class="wr-mvps">${l.map((x, i) => `<div class="${on(x, i) ? 'on' : ''}"><u style="width:${Math.max(0, Math.round(x.v / hi * 90))}%"></u><strong>${i + 1}</strong>${photo(x.p, 'xs')}<div><b>${e(x.name || x.p.name)}</b><small>${x.sub}</small></div><em>${plus(x.v)}</em></div>`).join('')}</div>`; };
  function cMvps(W, t) {
    const l = W.Y.teams.filter(x => x.mvp).map(x => ({ t: x, p: x.mvp, v: x.mvp.v, sub: `${e(x.name)} · ${x.mvp.gp} Spiele` })).sort((a, b) => b.v - a.v), r = l.findIndex(x => x.t === t) + 1;
    return card('c-lime', `MVP jedes Teams ${W.Y.lab}`, 'Der MVP jedes Teams', `${e(last(t.mvp.name))} ist MVP Nummer ${r} von ${l.length}`, bars(l, x => x.t === t), `${EK} für das Team in der Hauptrunde: so viele Kategorien mehr als mit einem typischen Waiver-Spieler (geschätzt).`);
  }
  const hairTxt = h => (h.i > 5 && h.i < 8 ? `${CNAME[h.c]} um ${de(h.d * 100, 2)} Prozentpunkte` : `${CNAME[h.c]} um einen`);
  const closeRows = (l, year) => l.map(g => { const h = hair(g)[0]; return row(ava(g.op.f, 's'), `${g.res === 'w' ? 'Gerade so' : g.res === 'l' ? 'Herzschmerz' : 'Unentschieden'} · ${wk(g, year)}`, e(g.op.name), h ? `Verlor ${hairTxt(h)}` : '', `${g.cw}:${g.cl}`, g.ct ? `${g.ct} remis` : '', g.res === 'l' ? 'down' : 'up'); }).join('');
  function cClose(W, t) {
    const l = t.close.slice().sort((a, b) => hair(b).length - hair(a).length || a.w - b.w), r = tally(l), near = min(t.reg, g => Math.abs(g.d)), hs = t.reg.flatMap(g => hair(g).map(h => ({ g, h })));
    return card('c-pink', `${t.name} · Enge Duelle ${W.Y.lab}`, 'Bis zum letzten Wurf', l.length ? `${rec(r)} in engen Duellen` : 'Kein einziges enges Duell', `
      <div class="wr-sub">${l.length ? 'Höchstens eine Kategorie Unterschied' : 'Das engste Duell'}</div>${closeRows((l.length ? l : [near]).slice(0, 6))}
      ${hs.length ? `<div class="wr-sub">Um Haaresbreite</div>${facts([fact('💇', plural(hs.length, 'Kategorie knapp verpasst', 'Kategorien knapp verpasst'), `${hs.slice(0, 3).map(x => `W${x.g.w}: ${hairTxt(x.h)}`).join(', ')}.`)])}` : ''}`,
    l.length > 6 ? `Und ${l.length - 6} weitere.` : 'Knapp heißt: ein Zähler, bei Quoten weniger als 0,1 Prozentpunkte.');
  }
  function podium(l, f, year) {
    const it = (x, i) => `<div class="p${i + 1}"><span class="wr-crown">${['🥇', '🥈', '🥉'][i]}</span>${ava(x.me.f, i ? '' : 'l')}<b class="${x.me.f === f ? 'me' : ''}">${e(x.me.name)}</b><strong>${de(x.x, 2)}</strong><small>${wk(x, year)}</small><i>${i + 1}</i></div>`;
    return `<div class="wr-pod">${[1, 0, 2].map(i => it(l[i], i)).join('')}</div>${l.slice(3, 5).map((x, i) => row(`<span class="wr-yr">${i + 4}</span>`, '', e(x.me.name), `${wk(x, year)} · ${score(x)} gegen ${e(x.op.name)}`, de(x.x, 2), '', '', x.me.f === f)).join('')}`;
  }
  function cScores(W, t) {
    const l = W.Y.teams.flatMap(x => x.reg).sort((a, b) => b.x - a.x), n = l.slice(0, 5).filter(g => g.me === t).length;
    return card('c-orange', `Stärkste Wochen ${W.Y.lab}`, 'Die stärksten Wochen der Saison', `${e(l[0].me.name)} dominiert Woche ${l[0].w}`, podium(l, t.f), `Kategorien im Schnitt gegen alle anderen Teams der Woche, 9 ist das Maximum. ${n ? `${n === 1 ? 'Eine davon ist' : `${n} davon sind`} von ${e(t.name)}.` : `Beste Woche von ${e(t.name)}: Platz ${l.indexOf(t.best) + 1} der Saison.`}`);
  }
  // Direkter Vergleich über alle Saisons bis einschließlich y, mit Playoffs
  function versus(m, f, y) {
    const o = {}, all = f.ts.filter(t => t.y <= y).flatMap(t => t.games);
    all.forEach(g => { const r = o[g.op.f.id] || (o[g.op.f.id] = { f: g.op.f, w: 0, l: 0, t: 0, c: { w: 0, l: 0, t: 0 } }); r[g.res]++; r.c.w += g.cw; r.c.l += g.cl; r.c.t += g.ct; });
    return { list: Object.values(o), tot: tally(all) };
  }
  function cVersus(m, f, y) {
    const V = versus(m, f, y), l = V.list.map(r => ({ ...r, p: pct(r) })), F = Math.min(...f.ts.map(t => t.y));
    const g = (cls, name, icon, a) => (a.length ? `<div class="wr-own ${cls}"><span class="wr-emo" aria-hidden="true">${icon}</span><small>${name}</small><div class="wr-grid4">${a.map(r => `<div title="Kategorien ${rec(r.c)}">${ava(r.f)}<small class="nm">${e(r.f.label)}</small><b>${rec(r)}</b></div>`).join('')}</div></div>` : '');
    return card('c-pink', `${f.label} · Direkter Vergleich`, F < y ? `Alle Duelle seit ${lab(F)}` : `Alle Duelle ${lab(F)}`, `${rec(V.tot)} gegen den Rest der Liga`, `
      ${g('own', 'Im Griff', '👑', l.filter(r => r.p > 0.5).sort((a, b) => b.p - a.p || pct(b.c) - pct(a.c)))}${g('even', 'Ausgeglichen', '🤝', l.filter(r => r.p === 0.5))}${g('they', 'Angstgegner', '😭', l.filter(r => r.p < 0.5).sort((a, b) => a.p - b.p || pct(a.c) - pct(b.c)))}`,
    `Gewonnene Matchups, mit Playoffs, ohne Platzierungsspiele. Teams über alle Namen${f.changed || l.some(r => r.f.changed) ? ' und Manager' : ''} hinweg.`);
  }
  function cCats(W, t) {
    const Y = W.Y, b = t.crank.indexOf(Math.min(...t.crank)), w = t.crank.lastIndexOf(Math.max(...t.crank)), av = 50;
    return card('c-blue', `${t.name} · Kategorien ${Y.lab}`, 'Stärken und Schwächen', `Stärkste Kategorie: ${CNAME[CATS[b]]}`, `<div class="wr-pos">${CATS.map((c, i) => { const q = Math.round(pct(t.cat[i]) * 100); return `<div title="${rec(t.cat[i])}"><strong>${c}</strong><i><u class="${q < 50 ? 'low' : ''}" style="width:${q}%"></u><s style="left:${av}%"></s></i><span><b>${q} %</b><small>Platz ${t.crank[i]}</small></span></div>`; }).join('')}</div>
      <div class="wr-leg"><span class="o">Hälfte der Duelle</span></div>
      ${tiles([[catFmt(6, t.per[6]), 'Wurfquote'], [de(t.per[0], 0), 'Punkte pro Woche'], [de(t.gp / t.reg.length), 'Spiele pro Woche']])}`, `So oft ging die Kategorie an dieses Team. ${pct(t.cat[w]) < 0.3 ? `${CNAME[CATS[w]]} sieht nach Absicht aus: nur ${de(pct(t.cat[w]) * 100, 0)} % gewonnen.` : `Luft nach oben: ${CNAME[CATS[w]]} (Platz ${t.crank[w]} von ${Y.n}).`}`);
  }
  const names = (W, l, pk = []) => { const q = [...l.map(id => W.v.player(id).name), ...pk.map(AR.pickTxt)]; return q.length ? e(q.slice(0, 3).join(', ') + (q.length > 3 ? ` und ${q.length - 3} mehr` : '')) : 'Picks'; };
  const tradeRow = (W, x, tag, cls) => row(ava(x.other.f, 's'), tag, names(W, x.got, x.gotP), `für ${names(W, x.gave, x.gaveP)} · ${e(x.other.name)}`, plus(x.net), x.w0 > 1 ? `ab Woche ${x.w0}` : 'vor der Saison', cls);
  function cMoves(W, t) {
    const pk = t.pick.filter(p => p.v > 0), tr = t.trades.filter(x => x.both && (x.inn || x.out)).sort((a, b) => b.net - a.net), b = tr[0] && tr[0].net > 0 ? tr[0] : null, w = tr.length && tr[tr.length - 1].net < 0 ? tr[tr.length - 1] : null, blind = t.trades.filter(x => !x.both);
    if (!pk.length && !t.trades.length) return '';
    return card('c-lime', `${t.name} · Waiver und Trades ${W.Y.lab}`, 'Waiver und Trades', pk.length ? `${e(last(W.v.player(pk[0].id).name))} war der beste Griff vom Waiver` : `${plural(t.trades.length, 'Trade', 'Trades')} in dieser Saison`, `
      ${tiles([[t.adds.length, 'Adds'], [t.trades.length, 'Trades'], [plus(sum(pk.map(p => p.v))), `${EK} aus Adds`]])}
      ${pk.length ? `<div class="wr-sub">Beste Pickups</div>${pk.slice(0, 3).map(p => { const q = W.v.player(p.id); return row(photo(q, 's'), '', e(q.name), `${meta(q)} · geholt in Woche ${p.w}`, plus(p.v), plural(p.gp, 'Spiel', 'Spiele')); }).join('')}` : ''}
      ${b || w ? `<div class="wr-sub">Trades</div>${b ? tradeRow(W, b, 'Bester Trade', 'up') : ''}${w ? tradeRow(W, w, 'Teuerster Trade', 'down') : ''}` : ''}
      ${blind.length ? `<div class="wr-sub">Mit Picks bezahlt oder bekommen</div>${blind.slice(0, 2).map(x => row(ava(x.other.f, 's'), x.got.length ? 'Geholt' : x.gave.length ? 'Abgegeben' : 'Pick-Tausch', x.got.length || !x.gave.length ? names(W, x.got, x.gotP) : names(W, x.gave, x.gaveP), `${(x.got.length ? x.gaveP : x.gotP).length || !x.got.length && !x.gave.length ? `für ${x.got.length || !x.gave.length ? names(W, x.gave, x.gaveP) : names(W, x.got, x.gotP)} · ` : ''}${e(x.others.map(o => o.name).join(' und '))}`, '', '')).join('')}` : ''}`,
    `Zahlen = ${EK} nach dem Wechsel, nur diese Hauptrunde. Picks zählen nicht mit, deshalb bekommen nur Trades Spieler gegen Spieler eine Bilanz.`);
  }
  function cDraft(W, t) {
    const D = W.draft; if (!D || !D.cls.some(p => p.gp)) return '';
    const Y = W.Y, win = D.teams[0], lose = D.teams[D.teams.length - 1], me = D.teams.find(x => x.t === t), T = p => Y.T[p.tid], P = p => W.v.player(p.id);
    const cup = (x, c, g) => `<div class="${c}"><span class="wr-cup">${g}<b>${x.grade}</b></span><b>${e(x.t.name)}</b><div>${x.l.slice(0, 3).map(p => photo(P(p), 's')).join('')}</div><small>${plus(x.v)} ${EK}</small></div>`;
    const r = (p, tag, cls, val, nt) => (p ? row(photo(P(p), 's'), tag, e(P(p).name), e(T(p).name), val, nt, cls, T(p) === t) : '');
    const steal = D.order ? max(D.cls.filter(p => p.rd > 1), p => p.v) : null, mine = me && me.l.find(p => p !== D.cls[0] && p !== steal && p.gp);
    return card('c-cyan', `Draft-Zeugnis ${Y.lab}`, `Draft-Zeugnis ${Y.lab}`, `${e(win.t.name)} gewinnt den Draft`, `<div class="wr-cups">${cup(win, 'win', '🏆')}${cup(lose, 'lose', '🚽')}</div>
      ${r(D.cls[0], 'Klassenbester', 'gold', plus(D.cls[0].v), D.order ? `Pick ${D.cls[0].pk}` : `${D.cls[0].gp} Spiele`)}
      ${steal && steal !== D.cls[0] ? r(steal, 'Steal des Drafts', 'up', plus(steal.v), `Pick ${steal.pk}`) : ''}
      ${mine ? r(mine, 'Bester Pick dieses Teams', 'gold', plus(mine.v), D.order ? `Pick ${mine.pk}` : `${mine.gp} Spiele`) : ''}`,
    `${me ? `${e(t.name)}: Platz ${me.rank} von ${D.teams.length}, Note ${me.grade}. ` : ''}Nur neue Spieler, ohne Keeper, gemessen am Ertrag in dieser Hauptrunde${Y.live ? ` bis Woche ${Y.played}` : ''}. Rookies für die Zukunft schneiden hier naturgemäß schlecht ab.`);
  }
  // Ausblick: nur für die neueste Saison, mit Dynasty-Rängen und heutigem Kader
  function cOutlook(ctx, W, t) {
    const d = ctx.data, nba = N(), idx = nba.dynastyIndex(d); if (!(d.DYNASTY_PLAYERS || []).length || !t.f.active) return '';
    const val = r => 1000 * Math.exp(-r / 60); // grob: Wert fällt mit dem Rang, Spitze zählt am meisten
    const of = f => { const l = nba.roster(d, f.id).map(p => { const q = idx(p.name); return q && { ...p, rank: q.rank, age: nba.age(q.dob) }; }).filter(Boolean).sort((a, b) => a.rank - b.rank), c = l.slice(0, 10).filter(p => p.age); return { f, l, v: sum(l.map(p => val(p.rank))), age: c.length ? sum(c.map(p => p.age * val(p.rank))) / sum(c.map(p => val(p.rank))) : 99 }; };
    const all = W.Y.teams.map(x => of(x.f)).filter(x => x.l.length), me = all.find(x => x.f === t.f); if (!me) return '';
    const n = all.length, rv = rankOf(all, x => x.v, me), ra = rankOf(all, x => -x.age, me), rs = rankOf(W.Y.teams, x => x.x, t), now = rs <= n / 2, rich = rv <= n / 2, young = ra <= n / 2;
    const [h, txt] = now && rich && young ? ['Das Fenster steht weit offen', 'Stark, wertvoll und jung. Die anderen dürfen sich Sorgen machen.'] : now && rich ? ['Das Fenster ist jetzt', 'Viel Qualität, aber der Kern wird nicht jünger. Jetzt angreifen.'] : now ? ['Ein letzter Anlauf', 'Es funktioniert noch, aber der Kader verliert an Wert. All in oder verkaufen.'] : rich && young ? ['Die Zukunft gehört diesem Team', 'Diese Saison ist Anlauf. Der Kader ist jung und wertvoll.'] : rich ? ['Besser als die Tabelle', 'Der Kader ist mehr wert, als die Ergebnisse zeigen.'] : young ? ['Geduld zahlt sich aus', 'Junger Kern, aber es fehlt noch an Substanz. Picks sammeln.'] : ['Zeit für den Umbau', 'Wenig Kategorien und ein älterer Kern. Ein Neuanfang könnte helfen.'];
    const ids = {}; Object.entries(W.Y.S.p).forEach(([id, p]) => { ids[nba.key(p[0])] = +id; });
    const r = p => row(photo({ id: ids[nba.key(p.name)] || 0, name: p.name }, 's'), '', e(p.name), `${e(p.pos)} · ${e(p.team || '')} · ${p.age} Jahre`, `#${p.rank}`, 'Dynasty');
    const yg = me.l.filter(p => p.age && p.age <= 23).slice(0, 4), old = me.l.filter(p => p.age >= 32).slice(0, 2);
    return card('c-cyan', `${t.name} · Ausblick`, 'Der Blick nach vorn', h, `${tiles([[`${rv}.`, `Kaderwert von ${n}`], [`${rs}.`, 'nach Stärke'], [de(me.age), 'Alter des Kerns']])}
      ${yg.length ? `<div class="wr-sub">Junger Kern · ${ra}. jüngster der Liga</div>${yg.map(r).join('')}` : ''}${old.length ? `<div class="wr-sub">Die Uhr tickt</div>${old.map(r).join('')}` : ''}`, `${txt} Nach den MFHFB-Dynasty-Rängen, ohne Draft-Picks.`);
  }
  function cYearbook(W, t) {
    return card('c-gold', `Jahrbuch ${W.Y.lab}`, 'Das Jahrbuch', `Jahrgang ${W.Y.lab}`, `<div class="wr-book">${W.Y.teams.slice().sort((a, b) => (b === t) - (a === t)).map(x => { const a = W.awards[x.tid]; return `<div class="${x === t ? 'on' : ''}"><span>${ava(x.f, 'l')}<i>${a.icon}</i></span><b>${a.name}</b><strong>${e(a.short)}</strong><small>${e(x.name)}</small></div>`; }).join('')}</div>`);
  }
  function cLeague(W, t) {
    const Y = W.Y, G = Y.teams.flatMap(x => x.reg.filter(g => g.res === 'w')), big = max(G, g => g.d * 10 + g.x), up = max(G.filter(g => g.me.seed > g.op.seed), g => (g.me.seed - g.op.seed) * 100 + g.d), lucky = max(Y.teams, x => x.luck), un = min(Y.teams, x => x.luck), busy = max(Y.teams, x => x.moves), ad = {};
    Y.teams.forEach(x => x.adds.forEach(a => { ad[a.id] = (ad[a.id] || 0) + 1; })); const most = max(Object.keys(ad), k => ad[k]), tr = max(Y.teams.flatMap(x => x.trades.filter(q => q.both)), x => x.net), nines = G.filter(g => g.cw === 9).length;
    const day = AR.dayGames({ years: [Y.y], seasons: { [Y.y]: Y } }, { [Y.y]: W.v }, 3)[0];
    return card('c-blue', `Liga-Momente ${Y.lab}`, 'Das war die Liga', `${de(sum(Y.teams.flatMap(x => x.reg.map(g => g.sums[1]))), 0)} Punkte, ${sum(Y.teams.map(x => x.td))} Triple-Doubles${W.trades.length ? `, ${plural(W.trades.length, 'Trade', 'Trades')}` : ''}`, facts([
      fact('💥', 'Höchster Sieg', `${e(big.me.name)} schlägt ${e(big.op.name)} in Woche ${big.w} mit ${score(big)}.${nines > 1 ? ` Insgesamt gab es ${nines} Sweeps mit 9:0.` : ''}`),
      up && fact('🪓', 'Größte Überraschung', `Nummer ${up.me.seed} ${e(up.me.name)} schlägt Nummer ${up.op.seed} ${e(up.op.name)} in Woche ${up.w} mit ${score(up)}.`),
      day && fact('⚡', 'Spiel des Jahres', `${e(day.p.name)} für ${e(day.t.name)} in Woche ${day.w}: ${lineTxt(day.r)}.`),
      tr && tr.net > 0 && fact('🦊', 'Coup des Jahres', `${e(tr.me.name)} holt ${names(W, tr.got)} von ${e(tr.other.name)} für ${names(W, tr.gave)}: ${plus(tr.net)} ${EK}.`),
      fact('🍀', 'Glück und Pech', `Am meisten Glück hatte ${e(lucky.name)} (${plus(lucky.luck)} Kategorien), am meisten Pech ${e(un.name)} (${plus(un.luck)}).`),
      most && ad[most] > 1 && fact('🧳', 'Wanderpokal', `${e(W.v.player(most).name)} wurde ${mal(ad[most])} vom Waiver geholt.`),
      busy.moves > 0 && fact('📞', 'Aktivstes Team', `${e(busy.name)} mit ${plural(busy.moves, 'Kaderbewegung', 'Kaderbewegungen')}.`),
    ]));
  }
  // Bester Gegenspieler: stärkste Woche eines Spielers gegen dieses Team
  const nemesis = (V, G) => max(G.flatMap(g => ((V[g.y].W[g.w] || {})[g.op.tid] || []).map(p => ({ g, p }))), x => x.p.v);
  function charm(W, t) {
    const n = t.reg.length, need = Math.max(3, Math.floor(n / 4));
    return max(t.players.map(p => { const ws = new Set(p.weeks.filter(x => x.gp >= 2).map(x => x.w)), a = tally(t.reg.filter(g => ws.has(g.w))), b = tally(t.reg.filter(g => !ws.has(g.w))); return { p, a, b, n: ws.size, d: pct(a) - pct(b) }; }).filter(x => x.n >= need && n - x.n >= 2 && x.d > 0), x => x.d + x.n / 100);
  }
  function cFacts(W, V, t) {
    const Y = W.Y, G = t.reg, nm = nemesis(V, G), ch = charm(W, t), sw = Y.teams.filter(x => x !== t).map(x => ({ x, r: AR.swap(t, x) })), hi = max(sw, x => pct(x.r)), lo = min(sw, x => pct(x.r));
    const st = Object.entries(t.nba).sort((a, b) => b[1] - a[1])[0], loyal = t.players.filter(p => p.weeks.length === G.length), sad = max(G.filter(g => g.res === 'l'), g => g.x), cheap = min(G.filter(g => g.res === 'w'), g => g.x);
    const one = { years: [Y.y], seasons: { [Y.y]: Y } }, vv = { [Y.y]: W.v }, day = AR.dayGames(one, vv, 3).find(x => x.t === t && x.w <= Y.reg), sit = AR.dayGames(one, vv, 4).find(x => x.t === t && x.w <= Y.reg);
    const cut = CATS.map((c, i) => { const r = x => x.cat.reduce((a, q, k) => (k === i ? a : { w: a.w + q.w, l: a.l + q.l, t: a.t + q.t }), { w: 0, l: 0, t: 0 }); return { c, p: rankOf(Y.teams, x => pct(r(x)), t) }; }), cb = min(cut, x => x.p);
    const up = max(G.filter(g => g.res === 'w' && t.seed - g.op.seed > 2), g => t.seed - g.op.seed);
    return card('c-gold wr-wide', `${t.name} · Fun Facts ${Y.lab}`, 'Fun Facts & Gun Facts', ch ? `Glücksbringer: ${e(ch.p.name)}` : 'Was sonst noch auffiel', facts([
      day && fact('⚡', 'Spiel der Saison', `${e(day.p.name)} in Woche ${day.w}: ${lineTxt(day.r)}.`),
      ch && fact('🧿', 'Glücksbringer', `${rec(ch.a)} in Wochen mit mindestens zwei Spielen von ${e(ch.p.name)}, sonst ${rec(ch.b)}.`),
      nm && fact('👹', 'Albtraum-Gegner', `${e(W.v.player(nm.p.id).name)} legte in Woche ${nm.g.w} für ${e(nm.g.op.name)} auf: ${lineTxt(nm.p.r.slice(1))} in ${plural(nm.p.gp, 'Spiel', 'Spielen')}.`),
      sit && fact('🪑', 'Vergessen auf der Bank', `${e(sit.p.name)} in Woche ${sit.w}: ${lineTxt(sit.r)}, nur leider nicht aufgestellt.`),
      hi && fact('🔀', 'Anderer Spielplan', `Mit den Gegnern von ${e(hi.x.name)} wären es ${rec(hi.r)}, mit denen von ${e(lo.x.name)} ${rec(lo.r)}.`),
      cb && cb.p < t.seed && fact('✂️', 'Weg damit', `Ohne die Kategorie ${CNAME[cb.c]} wäre es Platz ${cb.p} statt ${t.seed}.`),
      st && fact('🏟️', 'Lieblingsteam', `${plural(st[1], 'Spiel', 'Spiele')} kamen von Spielern aus ${e(N().teamName(st[0]))}, mehr als von jedem anderen NBA-Team.`),
      loyal.length && fact('🛡️', 'Immer da', `${e(loyal.slice(0, 3).map(p => p.name).join(', '))} ${loyal.length === 1 ? 'kam' : 'kamen'} in jeder Woche zum Einsatz.`),
      sad && sad.x > 4.5 && fact('😭', 'Umsonst geglänzt', `Woche ${sad.w}: Platz ${sad.rank} der Liga nach Stärke und trotzdem ${score(sad)} gegen ${e(sad.op.name)} verloren.`),
      cheap && cheap.x < 4.5 && fact('🍀', 'Billigster Sieg', `Woche ${cheap.w}: nur Platz ${cheap.rank} von ${cheap.n} nach Stärke, gegen ${e(cheap.op.name)} reichte es mit ${score(cheap)}.`),
      up && fact('🪓', 'Favoritenschreck', `Als Nummer ${t.seed} die Nummer ${up.op.seed} geschlagen: ${e(up.op.name)} in Woche ${up.w}.`),
      t.td > 0 && fact('🎩', 'Triple-Doubles', `${plural(t.td, 'Triple-Double', 'Triple-Doubles')} in der Aufstellung, Platz ${rankOf(Y.teams, x => x.td, t)} der Liga.`),
    ]), 'Alles aus der Hauptrunde.');
  }

  // ---------- Alle Saisons ----------
  function career(m, V, f) {
    const ts = f.ts.slice().sort((a, b) => a.y - b.y), G = ts.flatMap(t => t.reg), PO = ts.flatMap(t => t.po), pl = {};
    ts.forEach(t => Object.entries(V[t.y].W).filter(([w]) => t.games.some(g => g.w === +w)).forEach(([w, o]) => (o[t.tid] || []).forEach(p => { const x = pl[p.id] || (pl[p.id] = { ...V[t.y].player(p.id), v: 0, gp: 0, ys: new Set() }); x.v += p.v; x.gp += p.gp; x.ys.add(t.y); })));
    let run = 0, best = 0; G.forEach(g => { run = g.res === 'w' ? run + 1 : 0; best = Math.max(best, run); });
    return { ...AR.careerRow(m, f), ts, G, PO, run: best, sd: avg(ts.map(t => t.sd)), moves: sum(ts.map(t => t.moves)) / ts.length, gpw: sum(ts.map(t => t.gp)) / Math.max(1, G.length), players: Object.values(pl).sort((a, b) => b.v - a.v), top: max(G, g => g.x) };
  }
  function allCards(m, V, f) {
    m.years.forEach(y => season(m, V, y));
    const all = m.list.map(x => career(m, V, x)), C = all.find(c => c.f === f), n = all.length, nm = e(f.label), T = C.titles, bt = max(C.ts, t => pct(t.rec));
    const ys = `${lab(C.ts[0].y)} bis ${lab(C.ts[C.ts.length - 1].y)}`, who = f.changed ? ` ${e(f.owner || 'Der heutige Manager')} führt das Team seit ${lab(f.since)}, die Jahre davor gehören zur Teamgeschichte.` : '';
    const hero = card('c-cyan wr-hero', `${f.label} · Wrapped aller Saisons`, `${ys} · alle Saisons`, T.length ? `${T.length === 1 ? 'Ein Titel' : `${T.length} Titel`}, ${C.rec.w} Kategorien` : `${C.rec.w} Kategorien in ${plural(C.ts.length, 'Saison', 'Saisons')}`, `
      <div class="wr-who">${ava(f)}<div><b>${nm}</b><small>${rec(C.mu)} in Hauptrunden-Duellen, ${rec(C.po)} in den Playoffs${T.length ? ` · 🏆 ${T.map(lab).join(', ')}` : ''}</small></div></div>
      ${five(C.players)}
      ${tiles([[de(pct(C.rec) * 100) + ' %', 'Kategorien gewonnen'], [de(C.top.x), `Stärkste Woche · ${lab(C.top.y)} W${C.top.w}`], [C.run, 'Siege in Folge']])}
      <div class="wr-sub">Rang von ${n}</div>
      ${ranks([['Quote', rankOf(all, x => pct(x.rec), C)], ['Stärke', rankOf(all, x => x.x, C)], ['Glück', rankOf(all, x => x.luck, C)], ['Konstanz', rankOf(all, x => -x.sd, C)], ['Spiele pro Woche', rankOf(all, x => x.gpw, C)], ['Bewegungen pro Saison', rankOf(all, x => x.moves, C)]], n)}`, `${plural(C.apps, 'Playoff-Teilnahme', 'Playoff-Teilnahmen')} in ${plural(C.ts.length, 'Saison', 'Saisons')}.${who}`);
    const line = card('c-gold', `${f.label} · Alle Jahre`, 'Alle Jahre auf einen Blick', `Beste Hauptrunde: ${rec(bt.rec)} in ${lab(bt.y)}`, C.ts.slice().reverse().map(t => { const a = season(m, V, t.y).awards[t.tid]; return row(`<span class="wr-yr wr-yr2">${lab(t.y)}</span>`, `${a.icon} ${a.name}`, e(t.name), e(a.short), t.final === 1 ? '🏆' : t.final ? `${t.final}.` : '⏳', `${rec(t.rec)} · Platz ${t.seed}`); }).join(''), 'Rechts der Endplatz nach den Playoffs, darunter Bilanz und Platz der Hauptrunde.');
    const L = C.players.slice(0, 8), span = p => { const a = [...p.ys]; return a.length > 1 ? `${lab(Math.min(...a))} bis ${lab(Math.max(...a))}` : lab(a[0]); };
    const legends = card('c-lime', `${f.label} · Legenden`, 'Die Legenden des Teams', `${e(L[0].name)} ist der beste Spieler der Teamgeschichte`, bars(L.map(p => ({ p, v: p.v, sub: `${plural(p.gp, 'Spiel', 'Spiele')} · ${span(p)}` })), (_, i) => !i), `${EK} für dieses Team, mit Playoffs.`);
    const best = m.all.flatMap(t => t.reg).sort((a, b) => b.x - a.x);
    const scores = card('c-orange', 'Stärkste Wochen aller Zeiten', `Rekorde seit ${lab(m.years[0])}`, `${de(best[0].x, 2)} von 9 Kategorien sind der Rekord`, podium(best, f, true), `Kategorien im Schnitt gegen alle Teams der Woche. Beste Woche von ${nm}: ${de(C.top.x, 2)} (${lab(C.top.y)} W${C.top.w}), Platz ${best.indexOf(C.top) + 1} der Liga-Geschichte.`);
    const cl = [...C.G, ...C.PO].filter(g => Math.abs(g.d) <= 1), pick = cl.slice().sort((a, b) => (b.kind === 'po') - (a.kind === 'po') || hair(b).length - hair(a).length || b.y - a.y || b.w - a.w).slice(0, 5);
    const near = cl.length ? card('c-pink', `${f.label} · Enge Duelle`, 'Bis zum letzten Wurf', `${rec(tally(cl))} in engen Duellen`, `<div class="wr-sub">Fünf, die wehtaten oder guttaten</div>${closeRows(pick, true)}`, 'Höchstens eine Kategorie Unterschied, mit Playoffs. Playoff-Duelle zuerst.') : '';
    const mv = all.map(c => { const t = max(c.ts.filter(x => x.mvp), x => x.mvp.v); return t && { p: t.mvp, v: t.mvp.v, c, name: `${t.mvp.name} ${lab(t.y)}`, sub: `${e(c.f.label)} · ${t.mvp.gp} Spiele` }; }).filter(Boolean).sort((a, b) => b.v - a.v);
    const mvps = card('c-lime', 'Beste Einzelsaison jedes Teams', 'Beste Einzelsaison jedes Teams', `${e(mv[0].name)} ist das Maß der Dinge`, bars(mv, x => x.c === C), `${EK} in einer Hauptrunde. Die laufende Saison zählt mit ihrem heutigen Stand.`);
    const GG = [...C.G, ...C.PO], N1 = nemesis(V, GG), np = {}; GG.forEach(g => ((V[g.y].W[g.w] || {})[g.op.tid] || []).forEach(p => { const x = np[p.id] || (np[p.id] = { id: p.id, v: 0, gp: 0, y: g.y }); x.v += p.v; x.gp += p.gp; x.y = g.y; })); const nt = max(Object.values(np), x => x.v);
    const loyal = max(C.players, p => p.gp), day = AR.dayGames(m, V, 3).find(x => x.t.f === f), sit = AR.dayGames(m, V, 4).find(x => x.t.f === f);
    const dr = C.ts.flatMap(t => { const D = season(m, V, t.y).draft; return D ? D.cls.filter(p => p.tid === t.tid).map(p => ({ ...p, y: t.y })) : []; }), bp = max(dr, p => p.v), pu = max(C.ts.flatMap(t => t.pick.map(p => ({ ...p, y: t.y }))), p => p.v), trs = C.ts.flatMap(t => t.trades.map(x => ({ ...x, y: t.y }))), btr = max(trs.filter(x => x.both), x => x.net), part = {}; trs.forEach(x => { part[x.other.f.id] = (part[x.other.f.id] || 0) + 1; }); const pt = max(Object.keys(part), k => part[k]);
    const big = max(GG.filter(g => g.res === 'w'), g => g.d * 10 + (g.x || 0)), bad = min(GG.filter(g => g.res === 'l'), g => g.d * 10 + (g.x || 0)), cs = CATS.map((c, i) => ({ c, i, r: { w: sum(C.ts.map(t => t.cat[i].w)), l: sum(C.ts.map(t => t.cat[i].l)), t: sum(C.ts.map(t => t.cat[i].t)) } })), c1 = max(cs, x => pct(x.r)), c0 = min(cs, x => pct(x.r));
    const nmOf = (y, id) => e(V[y].player(id).name);
    const ff = card('c-gold wr-wide', `${f.label} · Fun Facts aller Saisons`, 'Fun Facts & Gun Facts', `${e(loyal.name)} stand ${loyal.gp}-mal in der Aufstellung`, facts([
      fact('🧬', 'Die DNA', `${CNAME[c1.c]} gewann das Team in ${de(pct(c1.r) * 100, 0)} % aller Duelle, ${CNAME[c0.c]} nur in ${de(pct(c0.r) * 100, 0)} %.`),
      day && fact('⚡', 'Bestes Einzelspiel', `${e(day.p.name)}: ${lineTxt(day.r)} (${lab(day.y)} W${day.w}).`),
      nt && fact('👹', 'Dauer-Albtraum', `${nmOf(nt.y, nt.id)} kostete dieses Team als Gegner rund ${de(nt.v)} Kategorien in ${plural(nt.gp, 'Spiel', 'Spielen')}.`),
      N1 && fact('🎬', 'Schlimmster Auftritt', `${nmOf(N1.g.y, N1.p.id)} für ${e(N1.g.op.name)} (${wk(N1.g, true)}): ${lineTxt(N1.p.r.slice(1))} in ${plural(N1.p.gp, 'Spiel', 'Spielen')}.`),
      sit && fact('🪑', 'Vergessen auf der Bank', `${e(sit.p.name)}, ${lab(sit.y)} W${sit.w}: ${lineTxt(sit.r)}.`),
      bp && bp.v > 0 && fact('💎', 'Bester Draft-Griff', `${nmOf(bp.y, bp.id)} (${lab(bp.y)}): ${plus(bp.v)} ${EK} im ersten Jahr.`),
      pu && pu.v > 0 && fact('🛒', 'Bester Waiver-Griff', `${nmOf(pu.y, pu.id)} (${lab(pu.y)}, geholt in Woche ${pu.w}): ${plus(pu.v)} ${EK}.`),
      btr && btr.net > 0 && fact('🦊', 'Bester Trade', `${lab(btr.y)}: ${names(season(m, V, btr.y), btr.got)} von ${e(btr.other.name)} für ${names(season(m, V, btr.y), btr.gave)}, ${plus(btr.net)} ${EK} in derselben Saison.`),
      pt && fact('🤝', 'Liebster Trade-Partner', `${e(m.fr[pt].label)} mit ${plural(part[pt], 'Trade', 'Trades')}.`),
      big && fact('💥', 'Höchster Sieg', `${score(big)} gegen ${e(big.op.name)} (${wk(big, true)}).`),
      bad && fact('🤕', 'Höchste Niederlage', `${score(bad)} gegen ${e(bad.op.name)} (${wk(bad, true)}).`),
    ]), 'Mit Playoffs. Draft, Waiver, Trades und die DNA zählen nur die Hauptrunde.');
    return [hero, line, cVersus(m, f, m.years[m.years.length - 1]), legends, scores, near, mvps, ff];
  }

  // ---------- Seite ----------
  function resolve(ctx, m) {
    const p = ctx.params || [], s0 = ctx.store.getJSON('wrapped', {}) || {}, s = p[0] === 'wrapped' ? { y: p[1] || s0.y, team: p[2] || s0.team } : s0;
    const all = s.y === 'alle', y = all ? 'alle' : m.years.find(x => keyOfYear(x) === s.y || String(x) === String(s.y)) || m.years[m.years.length - 1];
    const fs = (all ? m.list : m.seasons[y].teams.map(t => t.f)).slice().sort((a, b) => a.label.localeCompare(b.label, 'de'));
    return { all, y, fs, f: fs.find(f => String(f.id) === String(s.team)) || fs.find(f => f.id === ctx.league.myTeam) || fs[0] };
  }
  async function render(ctx, m, st, V) {
    const more = await MFHFB.data.load(ctx.league, ['teams', '?rankings', '?rosters-live']); N().init(more);
    const c = { ...ctx, data: { ...ctx.data, ...more } }, R = resolve(ctx, m), { f, y } = R;
    const seg = [...m.years.map(x => [keyOfYear(x), lab(x), x === y]), ['alle', '🌍 Alle Saisons', R.all]].map(([k, l, on]) => `<button type="button" class="seg-btn${on ? ' active' : ''}" data-wry="${k}" aria-pressed="${on}">${l}</button>`).join('');
    let cards;
    if (R.all) cards = allCards(m, V, f);
    else { const W = season(m, V, y), t = W.Y.teams.find(x => x.f === f); cards = t.empty ? [cHero(W, t), cYearbook(W, t), cLeague(W, t)] : [cHero(W, t), cCourse(W, t), cTops(W, t), t.mvp ? cMvps(W, t) : '', cClose(W, t), cScores(W, t), cVersus(m, f, y), cCats(W, t), cMoves(W, t), cDraft(W, t), y === m.years[m.years.length - 1] ? cOutlook(c, W, t) : '', cYearbook(W, t), cLeague(W, t), cFacts(W, V, t)]; }
    const nameOf = x => (R.all ? x.label : m.seasons[y].teams.find(t => t.f === x).name);
    return `<div class="wr"><div class="wr-ctl"><div class="seg wr-years" role="group" aria-label="Saison">${seg}</div>
      <div class="pick-row" role="group" aria-label="Team">${R.fs.map(x => `<button type="button" class="pick${x === f ? ' on sel-1' : ''}" data-wrt="${x.id}" aria-pressed="${x === f}"><span style="display:inline">${e(nameOf(x))}</span></button>`).join('')}</div></div>
      <div class="wr-cards">${cards.filter(Boolean).join('')}</div></div>`;
  }
  function mount(root, ctx) {
    const go = patch => {
      const cur = root.querySelector('[data-wry].active'), tm = root.querySelector('[data-wrt].on'), s = { y: cur ? cur.dataset.wry : '', team: tm ? tm.dataset.wrt : '', ...patch };
      ctx.store.setJSON('wrapped', s); ctx.params = ['wrapped', s.y, s.team];
      history.replaceState(null, '', ctx.href('leaguehistory', ...ctx.params)); ctx.refresh();
    };
    root.querySelectorAll('[data-wry]').forEach(b => b.addEventListener('click', () => go({ y: b.dataset.wry })));
    root.querySelectorAll('[data-wrt]').forEach(b => b.addEventListener('click', () => go({ team: b.dataset.wrt })));
    root.querySelectorAll('.wr-ph img').forEach(i => { const bad = () => i.remove(); i.addEventListener('error', bad); if (i.complete && !i.naturalWidth && i.src && i.loading !== 'lazy') bad(); });
  }

  AR.TABS.unshift({ id: 'wrapped', label: '🎁 Wrapped', fn: render, mount, lu: true });
  return { season, career, allCards, versus, render };
})();
