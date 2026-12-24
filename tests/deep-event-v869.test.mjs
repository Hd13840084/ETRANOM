import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/deep-event-v869.js','utf8');
assert(html.includes('deep-event-v869')&&html.includes('FPS — • v880'));
assert(html.includes('assets/deep-event-v869.js?v=869'));
assert(html.includes('deepEvent:null'));
let panel='',day=70; /* week 10 -> region 1 */
const sandbox={console,setTimeout:fn=>fn(),IT:'<div class="item">',
 REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
 REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
 DUNGEONS:Array.from({length:10},(_,i)=>['سیاه‌چال '+(i+1),'🕳️']),
 S:{lv:20,xp:0,coins:0,loot:{},deep:{depth:0,hidden:{},run:{r:1,wave:6},towerFloor:4}},
 fa:n=>String(n),escHtml:s=>String(s),toast:()=>{},hud:()=>{},save:()=>{},
 beep:()=>{},tehranDay:()=>day,coinGot:n=>n,gainXp:n=>n,deepSync:()=>{},
 deepState:()=>sandbox.S.deep,
 showDeep:()=>{panel='<h2>ژرفا</h2><div class="row closeRow"></div>'},
 deepHidden:()=>{sandbox.S.deep.hidden['d'+day]=1},
 battleVictoryHooks:()=>{},
 $:id=>id==='panel'?{get innerHTML(){return panel},set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(js,sandbox);
assert.equal(sandbox.__deepEvent869.objectives,3);
assert.equal(sandbox.__deepEvent869.extraButton,false);
sandbox.showDeep();
assert(panel.includes('رویداد هفتگی گذر ژرفا'));
sandbox.battleVictoryHooks({deepRun:true},{});
assert.equal(sandbox.S.deepEvent.dungeon,1);
sandbox.battleVictoryHooks({sourceTower:4},{});
assert.equal(sandbox.S.deepEvent.tower,1);
sandbox.deepHidden(0);
assert.equal(sandbox.S.deepEvent.hidden,1);
sandbox.claimDeepEvent869();
assert.equal(sandbox.S.deepEvent.claimed,1);
assert.equal(sandbox.S.coins,750);
assert.equal(sandbox.S.loot.r1,4);
assert.equal(sandbox.S.deep.depth,5);
sandbox.claimDeepEvent869();
assert.equal(sandbox.S.coins,750,'weekly reward cannot be claimed twice');
day=77;sandbox.showDeep();
assert.equal(sandbox.S.deepEvent.region,2,'next Tehran week rotates region');
assert.equal(sandbox.S.deepEvent.claimed,0);
console.log('deep-event-v869 ok: weekly hidden dungeon tower event at physical Deep Gate, recipe material reward, no extra button');
