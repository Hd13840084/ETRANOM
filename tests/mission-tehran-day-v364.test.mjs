import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),mis=fs.readFileSync('assets/ash-missions-v216.js','utf8');
assert(/v364|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(mis.includes('Asia/Tehran')&&mis.includes('نیمه‌شب به وقت تهران'));
const day=20000;
function ctxAt(now,missions){const ctx={S:{missions},Date:{now:()=>now},fa:String,toast(){},save(){},openPanel(){},closeBtn:'',IT:'',gainXp(){},hud(){},beep(){},supabase:null,currentUser:null};vm.createContext(ctx);vm.runInContext(idx.split('\n').find(l=>l.startsWith('function tehranDay')),ctx);vm.runInContext(mis,ctx);return ctx}
// 20:29 UTC is 23:59 Tehran: still Tehran day `day`; 20:31 UTC is 00:01 next Tehran day.
assert.equal(ctxAt(day*864e5+20.5*36e5-6e4,null).missionDay(day*864e5+20.5*36e5-6e4),day);
assert.equal(ctxAt(day*864e5+20.5*36e5+6e4,null).missionDay(day*864e5+20.5*36e5+6e4),day+1);
// Legacy UTC-day progress made after Tehran midnight is migrated, not wiped.
const legacy={day,week:Math.floor(day/7),streak:3,prog:{battle:2},claimed:{},wprog:{named:1},wclaimed:{}};
const migrated=ctxAt(day*864e5+21*36e5,legacy).missionState();
assert.equal(migrated.day,day+1);assert.equal(migrated.tz,1);
assert.equal(migrated.prog.battle,2);assert.equal(migrated.wprog.named,1);assert.equal(migrated.streak,3);
// A genuinely previous Tehran day still resets daily progress and keeps same-week progress.
const prev={day,week:Math.floor(day/7),tz:1,streak:3,prog:{battle:2},claimed:{battle:1},wprog:{named:1},wclaimed:{}};
const rolled=ctxAt((day+1)*864e5,prev).missionState();
assert.equal(rolled.day,day+1);assert.deepEqual({...rolled.prog},{});assert.equal(rolled.streak,3);
if(Math.floor((day+1)/7)===Math.floor(day/7))assert.equal(rolled.wprog.named,1);
console.log('mission-tehran-day-v364 ok');
