import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert';
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('outside-reset-clash-v1177'));
assert.equal((html.match(/\?v=1177/g)||[]).length,142);
assert(!html.includes('?v=1176'));
for(const k of ['dirty local progress','cloud snapshot carries a fresh monotonic stamp','signup without a session signs in itself','warm the same-origin Auth route','deep event survives','boss oath survives'])assert(html.includes(k),k);
// execute shipped applyCloudCityState dirty guard
const start=html.indexOf('function applyCloudCityState');
const end=html.indexOf('async function loadAccountData',start);
const fn=html.slice(start,end);
const ctx={console,window:{scheduleCloudSave(){ctx.scheduled++}},scheduled:0,
 S:{savedAt1046:100,heroName:'Hero',posUser:'u1',hp:82,mp:40,pot:2,coins:19,xp:90,loot:{r1:3},quests:{a:{state:'active'}},px:10,py:20,pscene:'outside',plot:{district:1,plot:20,type:1},houseBuild:{district:1,plot:20,type:1,stage:1}},
 currentUser:{id:'u1'},heroExists:false,saveDirty1046:true,saveBase1065:100,
 validHeroName:n=>typeof n==='string'&&n.length>=2,hud(){},maxHp:()=>104,maxMp:()=>80,heroStats:()=>({derived:{regenHp:1,regenMp:1}}),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 restoreQuestState(){throw new Error('cloud applied over dirty')},restoreExtraState(){},restoreHouseState(){},
 classIdFromValue:()=>null,SPEC_STATS:{},profileName:'Hero',$:()=>({textContent:''}),sanitizeFriends:x=>x,sanitizeParty:x=>x,sanitizeGuild:x=>x,authOpen:false,scene:'outside',hero:{},stampPosition(){},save(){}};
vm.createContext(ctx);vm.runInContext(fn,ctx);
// stale AND newer-stamp cloud both lose to dirty local
ctx.applyCloudCityState({savedAt1046:999999,heroName:'Hero',hp:104,mp:80,pot:3,coins:506,xp:0});
assert.equal(ctx.S.pot,2);assert.equal(ctx.S.hp,82);assert.equal(ctx.S.coins,19);assert(ctx.scheduled>0);
// explicit newer-local adopt bypasses dirty guard (force) - cloud fields apply via stubs path may throw at restoreQuest; use empty quests object still calls stub... adjust: replace stub
ctx.restoreQuestState=()=>{};ctx.S.quests={};
ctx.applyCloudCityState({savedAt1046:Date.now(),heroName:'Hero',hp:90,mp:50,pot:1,coins:30,xp:95,px:1,py:2,pscene:'city'},true);
assert.equal(ctx.S.hp,90);assert.equal(ctx.S.coins,30);
console.log('login-save-v1177 ALL PASS');
