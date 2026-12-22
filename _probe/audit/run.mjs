import fs from 'fs'; import zlib from 'zlib';
const D = '_probe/audit/', log = [];
const ck = { accept: 'application/json', Cookie: `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` }; const B = y => `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${y}/segments/0/leagues/91260355`;
const g = async u => { const r = await fetch(u, { headers: ck }); return { s: r.status, j: r.ok ? await r.json() : null }; };
const r = await g(B(2026) + '?view=mRoster&view=mTeam&view=mStatus');
const ros = r.j.teams.flatMap(t => (t.roster.entries || []).map(e => ({ t: t.id, p: e.playerId, n: e.playerPoolEntry.player.fullName, a: e.acquisitionType, d: e.acquisitionDate, k: e.playerPoolEntry.keeperValue, kf: e.playerPoolEntry.keeperValueFuture, st: e.status })));
fs.writeFileSync(D + 'acq.json', JSON.stringify(ros)); log.push('Typen ' + JSON.stringify(ros.reduce((o, x) => (o[x.a] = (o[x.a] || 0) + 1, o), {}))); log.push('Status ' + JSON.stringify(r.j.status));
ros.filter(x => x.a === 'TRADE').sort((a, b) => a.d - b.d).forEach(x => log.push(new Date(x.d).toISOString() + ' ' + x.t + ' ' + x.n));
for (const y of [2027]) { const x = await g(B(y) + '?view=mSettings&view=mStatus&view=mTeam'); log.push(y + ' Liga HTTP ' + x.s); }
const sp = await g('https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/2026'); log.push('Saison 2026 ' + sp.s + ' ' + JSON.stringify(Object.fromEntries(Object.entries(sp.j || {}).filter(([k, v]) => typeof v !== 'object'))));
const dd = await g(B(2026) + '?view=mDraftDetail&view=mSettings'); log.push('Draft ' + JSON.stringify(dd.j.draftDetail && { ...dd.j.draftDetail, picks: (dd.j.draftDetail.picks || []).length, bsp: (dd.j.draftDetail.picks || []).slice(0, 3) })); log.push('DraftSettings ' + JSON.stringify(dd.j.settings.draftSettings).slice(0, 900)); log.push('TradeSettings ' + JSON.stringify(dd.j.settings.tradeSettings)); log.push('ScheduleSettings ' + JSON.stringify(dd.j.settings.scheduleSettings).slice(0, 1500)); log.push('Slots ' + JSON.stringify(dd.j.settings.rosterSettings.lineupSlotCounts));
for (const l of ['1312799736218017792']) { const x = await (await fetch(`https://api.sleeper.app/v1/user/546805778645245952/leagues/nfl/2027`)).json(); log.push('Sleeper 2027 Ligen ' + JSON.stringify(x).slice(0, 300)); }
fs.writeFileSync(D + 'log2.txt', log.join('\n')); console.log(log.join('\n'));
