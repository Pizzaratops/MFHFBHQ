import fs from 'fs';
import { execFileSync } from 'child_process';
const D = '_probe/audit/', log = []; const ck = { accept: 'application/json', Cookie: `espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}` };
const d = await (await fetch('https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/2026/segments/0/leagues/1340233816?view=mRoster&view=mTeam&view=mMatchupScore&view=mStatus&view=mSettings', { headers: ck })).json();
log.push('Teams ' + (d.teams || []).length + ' Liga ' + (d.settings || {}).name + ' scoringType ' + ((d.settings || {}).scoringSettings || {}).scoringType + ' status ' + JSON.stringify(d.status).slice(0, 300));
(d.teams || []).forEach(t => log.push([t.id, 'roster' in t, ((t.roster || {}).entries || []).length, 'seed ' + t.playoffSeed, 'rankFinal ' + t.rankCalculatedFinal, 'elim ' + t.eliminatedMatchupPeriod, 'W-L ' + ((t.record || {}).overall || {}).wins + '-' + ((t.record || {}).overall || {}).losses].join(' | ')));
log.push('Schlüssel leeres Team: ' + JSON.stringify(Object.keys((d.teams || []).find(t => !((t.roster || {}).entries || []).length) || {})));
const sh = (n, a, o = {}) => { try { return execFileSync(n, a, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], ...o }); } catch (e) { return 'FEHLER ' + (e.stdout || '') + (e.stderr || e.message); } };
log.push('--- Wächter (nur lesen)\n' + sh('node', ['automation/waechter.js'], { env: { ...process.env, WAECHTER_DRY: '1' } }));
log.push('--- pages/builds POST\n' + sh('gh', ['api', '-X', 'POST', 'repos/Pizzaratops/MFHFBHQ/pages/builds']));
log.push('--- pages GET\n' + sh('gh', ['api', 'repos/Pizzaratops/MFHFBHQ/pages', '--jq', '.build_type,.source,.status']));
log.push('--- Branch-Stand schreiben (Testbranch status-test)\n' + (() => {
  const R = 'repos/Pizzaratops/MFHFBHQ', J = (m, u, b) => JSON.parse(sh('gh', ['api', '-X', m, u, '--input', '-'], { input: JSON.stringify(b) }) || '{}');
  try { const blob = J('POST', R + '/git/blobs', { content: '{"test":1}', encoding: 'utf-8' }).sha, tree = J('POST', R + '/git/trees', { tree: [{ path: 'status.json', mode: '100644', type: 'blob', sha: blob }] }).sha, c = J('POST', R + '/git/commits', { message: 'test', tree, parents: [] }).sha; return `blob ${blob} tree ${tree} commit ${c}`; } catch (e) { return 'FEHLER ' + e.message; }
})());
fs.writeFileSync(D + 'log2.txt', log.join('\n')); console.log(log.join('\n'));
