import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),mis=fs.readFileSync('assets/ash-missions-v216.js','utf8');
assert(/v362|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(idx.includes("missions:null"));
assert(idx.includes("'counters','missions'"));
assert(mis.includes('sameWeek')&&mis.includes('weekly progress survives daily rollover'));
const day=20000,ctx={S:{missions:{day:day-1,week:Math.floor((day-1)/7),streak:4,prog:{battle:3},claimed:{battle:1},wprog:{named:2},wclaimed:{fountain:1}}},Date:{now:()=>day*864e5},fa:n=>String(n),toast(){},save(){},openPanel(){},closeBtn:'',IT:'<div>',gainXp(){},hud(){},beep(){},supabase:null,currentUser:null,tehranDay:now=>Math.floor((now??day*864e5)/864e5)};
vm.createContext(ctx);vm.runInContext(mis,ctx);
const m=ctx.missionState();
assert.equal(m.day,day);assert.equal(m.streak,4);
assert.deepEqual({...m.prog},{});assert.deepEqual({...m.claimed},{});
if(Math.floor(day/7)===Math.floor((day-1)/7)){assert.equal(m.wprog.named,2);assert.equal(m.wclaimed.fountain,1)}
console.log('mission-persistence-v362 ok');
