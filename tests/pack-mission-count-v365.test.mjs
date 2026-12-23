import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),mis=fs.readFileSync('assets/ash-missions-v216.js','utf8');
assert(/v365|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(idx.includes('function event(key,amount)'));
assert(idx.includes("1+(Array.isArray(mob.packMates)?Math.min(8,mob.packMates.length):0)"));
assert(mis.includes('pack victory counts every pack member'));
let toasts=[];
function make(day){const ctx={S:{missions:null},Date:{now:()=>day*864e5},fa:String,toast:t=>toasts.push(t),save(){},openPanel(){},closeBtn:'',IT:'',gainXp(){},hud(){},beep(){},supabase:null,currentUser:null,tehranDay:now=>Math.floor((now??day*864e5)/864e5)};vm.createContext(ctx);vm.runInContext(mis,ctx);return ctx}
let day=20000,ctx=make(day);
while(!(ctx.missionSet(day).some(q=>q[0]==='battle')&&ctx.missionSet(Math.floor(day/7)+9999).some(q=>q[0]==='battle'))){day++;ctx=make(day)}
ctx.missionEvent('battle',3); // leader + two pack mates completes the daily 3 in one victory
let m=ctx.S.missions;
assert.equal(m.prog.battle,3);assert.equal(m.wprog.battle,3);
assert.ok(toasts.some(t=>t.includes('مأموریت روزانه')));
ctx.missionEvent('battle',99); // amount is bounded and weekly progress caps at 9
m=ctx.S.missions;
assert.equal(m.prog.battle,3);assert.equal(m.wprog.battle,9);
assert.ok(toasts.some(t=>t.includes('مأموریت هفتگی')));
console.log('pack-mission-count-v365 ok day='+day);
