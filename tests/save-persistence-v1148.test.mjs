import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const i=idx.indexOf('function applyCloudCityState');
let j=i,depth=0;for(;j<idx.length;j++){if(idx[j]==='{')depth++;else if(idx[j]==='}'&&--depth===0){j++;break}}
assert(i>0&&j>i,'applyCloudCityState found');
const body=idx.slice(i,j);
function run(S,city){
  let scheduled=0,saved=0;
  const fn=new Function('S','city','currentUser','heroExists','validHeroName',
   'classIdFromValue','SPEC_STATS','restoreQuestState','heroStats','maxHp','maxMp',
   'clamp','save','window','restoreExtraState','restoreHouseState','hud','$','profileName','hero','scene','authOpen','stampPosition',
   body+';applyCloudCityState(city);return {S,heroExists};');
  const window={scheduleCloudSave:()=>scheduled++};
  const out=fn(S,city,{id:'u1'},true,v=>typeof v==='string'&&v.length>=2,
   ()=> 'warrior',{},()=>{},
   ()=>({derived:{regenHp:2,regenMp:1}}),()=>200,()=>100,
   (v,a,b)=>Math.max(a,Math.min(b,v)),()=>saved++,window,()=>{},()=>{},()=>{},
   ()=>({textContent:''}),'Eron',{x:0,y:0},'city',true,()=>{});
  return{...out,scheduled:()=>scheduled};
}
// stale cloud must not revert newer local potion/HP/MP/coins/XP
let r=run({savedAt1046:200000,heroName:'Eron',posUser:'u1',pot:2,hp:150,mp:40,coins:306,xp:90,lv:3},
 {savedAt1046:100000,heroName:'Eron',heroCreated:1,pot:3,hp:88,mp:48,coins:506,xp:7,lv:3});
assert.equal(r.S.pot,2,'potion use kept');assert.equal(r.S.hp,150);
assert.equal(r.S.mp,40);assert.equal(r.S.coins,306);assert.equal(r.S.xp,90);
assert.equal(r.scheduled(),1,'newer local pushed back to cloud');
// newer cloud applies + offline regen (1h: hp+2*360 capped, mp+360 capped)
const now=Date.now();
r=run({savedAt1046:now-7200e3,heroName:'Eron',posUser:'u1',pot:3,hp:10,mp:10,coins:1,xp:0,lv:3},
 {savedAt1046:now-3600e3,heroName:'Eron',heroCreated:1,pot:5,hp:50,mp:20,coins:999,xp:50,lv:3});
assert.equal(r.S.pot,5);assert.equal(r.S.coins,999);
assert.equal(r.S.hp,200,'offline HP regen to cap');
assert.equal(r.S.mp,100,'offline MP regen to cap');
// dead never revives offline
r=run({savedAt1046:now-7200e3,heroName:'Eron',posUser:'u1',hp:0,mp:0,lv:3},
 {savedAt1046:now-3600e3,heroName:'Eron',heroCreated:1,hp:0,mp:0,lv:3});
assert.equal(r.S.hp,0,'no offline revive');
// shipped wiring
for(const s of ['v1148 Eron 18:54','regenAt1148',
 'potion/MP/HP change persists the same turn'])
 assert(idx.includes(s),'missing '+s);
assert(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1148"'));
assert((idx.match(/\?v=1148/g)||[]).length===141);
console.log('ALL PASS v1148 save persistence');
