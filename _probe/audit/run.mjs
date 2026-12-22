// Probe 2 (22.12.2026): neue Sync-Skripte echt laufen lassen, Rohantworten für lokale Tests sichern
import fs from 'fs'; import zlib from 'zlib'; import { execSync } from 'child_process';
const D = '_probe/audit/'; const gz = (n, s) => fs.writeFileSync(D + n + '.gz', zlib.gzipSync(s, { level: 9 })); const log = [];
const run = c => { try { const o = execSync(c + ' 2>&1', { maxBuffer: 1e8 }).toString(); log.push('$ ' + c + '\n' + o); } catch (e) { log.push(`$ ${c} (Exit ${e.status})\n` + (e.stdout || '')); } };
run('node leagues/bwp/scripts/sync-espn-player-stats.js'); run('node sports/nfl/scripts/sync-projections.js bwp'); run('node sports/nfl/scripts/sync-projections.js dope');
for (const f of ['leagues/bwp/data/player-stats.js', 'leagues/bwp/data/projections.js', 'leagues/dope/data/projections.js']) gz(f.replace(/\//g, '_'), fs.readFileSync(f));
fs.writeFileSync(D + 'log2.txt', log.join('\n')); console.log(log.join('\n'));
