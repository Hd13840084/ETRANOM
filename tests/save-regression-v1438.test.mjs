import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
lf=fs.readFileSync('assets/live-faults-v318.js','utf8');
assert(idx.includes('etranom-v1438'));assert(main.includes("BUILD='2026-12-26-etranom-v1438'"));
assert(main.includes("profileName='',"));assert(!main.includes("profileName='Eron'"));
assert(!lf.includes('location.replace')&&!lf.includes("set('cb'"),'no cb reload path');
assert(main.includes('__accountSwitchReset1438'));assert(main.includes('__saveBlocked1438'));
// execute the real applyCloudCityState extracted from main
const i=main.indexOf('function applyCloudCityState'),j=main.indexOf('async function loadAccountData',i);
const fn=main.slice(i,j);
function ctxFor(S){
 const ctx={console,Date,isFinite,JSON,Object,Array,String,Number,
  S,currentUser:{id:'u1'},heroExists:true,profileName:S.heroName,saveDirty1046:false,
  saveBase1065:0,authOpen:false,scene:'in',hero:{x:0,y:0},
  validHeroName:v=>typeof v==='string'&&v.trim().length>=2&&v.trim().length<=20,
  classIdFromValue:v=>v||'',SPEC_STATS:{},clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  maxHp:()=>132,maxMp:()=>86,heroStats:()=>({derived:{regenHp:1,regenMp:1}}),
  restoreQuestState:()=>{},restoreExtraState:()=>{},restoreHouseState:()=>{},
  stampPosition:()=>{},sanitizeFriends:v=>v,sanitizeParty:v=>v,sanitizeGuild:v=>v,
  hud:()=>{},save:()=>{},setTimeout:()=>0,$:()=>({textContent:''})};
 ctx.window={scheduleCloudSave:()=>{ctx.scheduled=(ctx.scheduled||0)+1}};
 vm.createContext(ctx);vm.runInContext(fn,ctx);return ctx;
}
// level3 local vs newer-stamped level1 cloud (v1437 incident): blocked
let S={lv:3,hp:132,mp:86,heroName:'Eron',heroCreated:1,heroCreatedAt:'2026-12-25T00:00:00.000Z',posUser:'u1',savedAt1046:1000,cls:'gunner'};
let c=ctxFor(S);
assert.equal(c.applyCloudCityState({lv:1,hp:79,mp:64,heroName:'Eron',heroCreated:1,savedAt1046:999999,cls:'wizard'}),false);
assert.equal(S.lv,3);assert.equal(S.hp,132);assert.equal(S.cls,'gunner');assert(c.scheduled>=1);
// proven recreate (different heroCreatedAt) lower level: allowed
S={lv:3,hp:132,mp:86,heroName:'Eron',heroCreated:1,heroCreatedAt:'2026-12-25T00:00:00.000Z',posUser:'u1',savedAt1046:1000,cls:'gunner'};
c=ctxFor(S);
assert.equal(c.applyCloudCityState({lv:1,hp:120,mp:60,heroName:'Eron',heroCreated:1,heroCreatedAt:'2026-12-26T00:00:00.000Z',savedAt1046:999999,cls:'wizard'}),true);
assert.equal(S.lv,1);assert.equal(S.cls,'wizard');
// other-account stamped save: blocked
S={lv:1,hp:120,mp:60,heroName:'',heroCreated:0,posUser:'u1',savedAt1046:0,cls:'warrior'};
c=ctxFor(S);
assert.equal(c.applyCloudCityState({lv:9,heroName:'Other',heroCreated:1,posUser:'u2',savedAt1046:999999}),false);
assert.equal(S.lv,1);
console.log('v1438 PASS save regression guard, recreate allowed, posUser blocked, no cb reload');
