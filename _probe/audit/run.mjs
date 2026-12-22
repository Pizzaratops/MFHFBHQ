import fs from 'fs'; import { execSync } from 'child_process';
const D = '_probe/audit/', log = [];
const run = (c, cwd) => { try { const o = execSync(c + ' 2>&1', { maxBuffer: 1e8, cwd, env: process.env }).toString(); log.push('$ ' + c + '\n' + o); } catch (e) { log.push(`$ ${c} (Exit ${e.status})\n` + (e.stdout || '')); } };
for (const s of ['sync-espn-rosters', 'sync-espn-weekly-scores', 'sync-espn-player-stats']) run(`node scripts/${s}.js`, 'leagues/bwp');
run('node sports/nfl/scripts/sync-projections.js bwp'); run('node scripts/sync-max-pf.js bwp'); run('node sports/nfl/scripts/snapshot-matchups.js bwp'); run('node sports/nfl/scripts/snapshot-matchups.js bwp --force');
run('node scripts/sync-sleeper.js', 'leagues/dope'); run('node sports/nfl/scripts/sync-projections.js dope'); run('node sports/nfl/scripts/snapshot-matchups.js dope --force');
run('git diff --stat -- leagues'); execSync(`tar czf ${D}data.tgz leagues/bwp/data leagues/dope/data`); execSync('git checkout -- leagues');
fs.writeFileSync(D + 'log2.txt', log.join('\n')); console.log(log.join('\n'));
