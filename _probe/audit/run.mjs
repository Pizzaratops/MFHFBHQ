import fs from 'fs'; import zlib from 'zlib'; import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const D = '_probe/audit/', log = []; const sf = require('../../leagues/dope/scripts/lib/sleeper-fetch.js');
const raw = await sf.fetchRaw({ leagueId: '1312799736218017792', withStats: true, log: m => log.push(m), loadPlayers: async () => sf.slimPlayers(await sf.getJson(`${sf.API}/players/nfl`)) });
fs.writeFileSync(D + 'raw.json.gz', zlib.gzipSync(JSON.stringify(raw), { level: 9 })); log.push('raw ' + Math.round(fs.statSync(D + 'raw.json.gz').size / 1024) + ' KB', JSON.stringify(raw.winnersBracket.slice(0, 6)));
fs.writeFileSync(D + 'log2.txt', log.join('\n')); console.log(log.join('\n'));
