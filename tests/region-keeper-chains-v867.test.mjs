import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/region-chains-v867.js','utf8');
const unified=fs.readFileSync('assets/unified-physical-v847.js','utf8');
assert(html.includes('region-keeper-chains-v867'));
assert(html.includes('assets/region-chains-v867.js?v=867'));
assert(html.includes('regionChains:{}'));
assert(html.includes('v867 region chains sanitized'));
assert(unified.includes('__regionChainMarker867'));

const regions=Array.from({length:10},(_,i)=>({
  name:'منطقه '+(i+1),icon:'◆',
  zones:['الف','ب','ج','د','ه'].map(z=>z+(i+1))}));
const loot=Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]);
let panel='';
const sandbox={
  console,setTimeout,IT:'<div class="item">',closeBtn:'<div class="row closeRow"></div>',
  REGIONS:regions,REGION_LOOT:loot,
  S:{lv:20,xp:0,coins:100,loot:{r2:3},regionChains:{2:{step:0,state:'available',defeated:9},3:{step:0,state:'available',defeated:0}}},
  fa:n=>String(n),toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
  coinGot:n=>n,gainXp:n=>n,
  sourceQuestState830:()=>({step:6}),
  livingMonsterDef:(r,zi,slot)=>({name:'باس '+r+'-'+zi+'-'+slot}),
  zoneObj:(r,zi)=>({lv:(r-1)*10+(zi-1)*2+1,lvMax:(r-1)*10+zi*2}),
  npcPanel:()=> 'base',showQuests:()=>{panel='<h2>مأموریت‌ها</h2><div class="row closeRow"></div>'},
  questTrack:()=>{},battleVictoryHooks:()=>{},
  openPanel:h=>{panel=h},
  $:id=>id==='panel'?{get innerHTML(){return panel},set innerHTML(v){panel=v}}:
    id==='questTrack'?{style:{},textContent:''}:null,
};
sandbox.window=sandbox;
vm.createContext(sandbox);
vm.runInContext(js,sandbox);

assert.equal(sandbox.__regionChains867.totalSteps,54);
assert.equal(sandbox.__regionChains867.extraButton,false);
assert.equal(sandbox.__regionChainMarker867({id:'region-guard-2'}),' !');
sandbox.npcPanel({id:'region-guard-2'});
assert(panel.includes('مرحله 1 از ۶')&&panel.includes('قبول از نگهبان منطقه'));
sandbox.acceptRegionChain867(2);
assert.equal(sandbox.S.regionChains[2].state,'active');
sandbox.battleVictoryHooks({bossRoom:{r:2,zi:2,kind:'mini'}},{});
assert.equal(sandbox.S.regionChains[2].defeated,0,'wrong area cannot complete step');
sandbox.battleVictoryHooks({bossRoom:{r:2,zi:1,kind:'mini'}},{});
assert.equal(sandbox.S.regionChains[2].defeated,1);
assert.equal(sandbox.__regionChainMarker867({id:'region-guard-2'}),' ?');
const coins=sandbox.S.coins;
sandbox.turnRegionChain867(2);
assert.equal(sandbox.S.regionChains[2].step,1);
assert.equal(sandbox.S.loot.r2,0,'material delivered exactly once');
assert(sandbox.S.coins>coins);
sandbox.npcPanel({id:'region-guard-3'});
assert(panel.includes('اول زنجیره نگهبان منطقه 2'),'next region locked until previous chain complete');
sandbox.showQuests();
assert(panel.includes('زنجیره نگهبان منطقه 2')&&!panel.includes('قبول از نگهبان منطقه'),
  'quest panel displays but physical guard owns accept/turn-in');
console.log('region-keeper-chains-v867 ok: 9 regions x 6 physical guard steps, boss-room objective, material delivery, sequential lock, marker, no extra button');
