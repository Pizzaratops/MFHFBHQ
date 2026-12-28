const fs=require('fs');const L=44361109,B='https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba';
const C=process.env.ESPN_S2?`espn_s2=${process.env.ESPN_S2}; SWID=${process.env.SWID}`:'';
const O=[];const log=(...a)=>O.push(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));
async function get(u,h={}){const r=await fetch(u,{headers:{'User-Agent':'mfhfb-hq-bot',Cookie:C,...h}});if(!r.ok){log('HTTP',r.status,u);return null}return r.json()}
(async()=>{for(const y of [2020,2021,2022,2023,2024,2025,2026,2027]){const U=`${B}/seasons/${y}/segments/0/leagues/${L}`;
const d=await get(`${U}?view=mSettings&view=mTeam&view=mMatchupScore&view=mDraftDetail&view=mStatus`);if(!d)continue;
log('=====',y,'keys',Object.keys(d));log('status',d.status);
log('sched',{...d.settings.scheduleSettings,divisions:0,matchupPeriods:d.settings.scheduleSettings.matchupPeriods});log('scoring',d.settings.scoringSettings.scoringType,d.settings.scoringSettings.scoringItems.map(i=>i.statId+(i.isReverseItem?'r':'')).join());log('roster',d.settings.rosterSettings.lineupSlotCounts);log('draftset',{k:d.settings.draftSettings.keeperCount,type:d.settings.draftSettings.type});
d.teams.forEach(t=>log('T',t.id,t.name,(t.owners||[]).length,'po',t.primaryOwner?'y':'n','seed',t.playoffSeed,'final',t.rankCalculatedFinal,t.rankFinal,t.record&&t.record.overall,t.transactionCounter));
const s=d.schedule;log('sched n',s.length,'m0',s[0]);log('last',s[s.length-1]);
const p=(d.draftDetail||{}).picks||[];log('draft',p.length,'keepers',p.filter(x=>x.keeper).length,'reserved',p.filter(x=>x.reservedForKeeper).length,'rounds',Math.max(0,...p.map(x=>x.roundId)),p.slice(0,3));
const mp=d.settings.scheduleSettings.matchupPeriods;
const m5=s.find(m=>m.matchupPeriodId===5);const sp=Object.keys((m5.home||{}).pointsByScoringPeriod||{});log('sp w5',sp);
for(const sc of [sp[0]||32, 5]){const b=await get(`${U}?view=mBoxscore&view=mMatchupScore&scoringPeriodId=${sc}`);if(!b)continue;const wm=b.schedule.filter(m=>m.home&&m.home.rosterForMatchupPeriod);log('box',sc,'with rosterForMatchupPeriod',wm.map(m=>m.matchupPeriodId).join(),'cur',b.schedule.filter(m=>m.home&&m.home.rosterForCurrentScoringPeriod).map(m=>m.matchupPeriodId).join());
const m=wm[0];if(m){log('side keys',Object.keys(m.home));const e=m.home.rosterForMatchupPeriod.entries;log('entries',e.length);log('E0',JSON.stringify(e[0]).slice(0,3000));log('CS',m.home.cumulativeScore)}}
for(const w of [1,30,80]){const t=await get(`${U}?view=mTransactions2&scoringPeriodId=${w}`);const x=(t&&t.transactions)||[];const c={};x.forEach(q=>c[q.type+'/'+q.status]=(c[q.type+'/'+q.status]||0)+1);log('tx',w,c);const tr=x.find(q=>/TRADE/.test(q.type));if(tr)log(JSON.stringify(tr).slice(0,900));}
}
fs.writeFileSync('_probe/tthq/out.txt',O.join('\n').replace(/\{[0-9A-F-]{36}\}/gi,'{GUID}'));})();
