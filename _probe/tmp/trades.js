// temporär: Stichprobe echter Dynasty-Trades (1QB) zum Eichen der Werteskala
const fs = require('fs');
const [,, pages = '1', len = '50', days = '30'] = process.argv;
(async () => {
  const end = new Date(), start = new Date(Date.now() - Number(days) * 864e5);
  const out = [];
  for (let page = 1; page <= Number(pages); page++) {
    const body = { sideA: [], sideB: [], isSuperflex: [false], starters: [6,7,8,9,10,11,12,13,14], teams: [10,12,14,16], leagueType: 'Dynasty', ppr: [0,.5,1], tep: [0,.25,.5,.75,1,1.25,1.5], maxAssetCount: 8, startDate: start, endDate: end, page, pageLength: Number(len), isBestball: [false] };
    const r = await fetch('https://dynasty-daddy.com/api/v1/trade/search', { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0' }, body: JSON.stringify(body) });
    const t = await r.text(); console.log(page, r.status, t.length, t.slice(0, page === 1 ? 700 : 80));
    if (!r.ok) break;
    let j; try { j = JSON.parse(t); } catch (e) { break; }
    out.push(j); await new Promise(x => setTimeout(x, 700));
  }
  fs.writeFileSync('_probe/tmp/trades.json', JSON.stringify(out));
})();
