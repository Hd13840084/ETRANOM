import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/boss-oaths-v887.js','utf8');
assert(html.includes('boss-oaths-v887'));
assert(html.includes('FPS — • v888'));
assert(html.includes('bossOathsDerived887'));
let panel='',baseVictories=0;
const sandbox={console,setTimeout:()=>0,IT:'<div class="item">',scene:'z2_1',
 S:{hp:50,mp:10,coins:100,loot:{shard:0,r2:0},
   bossOath887:{r:99,zi:1,kind:'mini',id:'bad',active:1}},
 fa:n=>String(n),toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 coinGot:n=>Math.min(n,999999999-sandbox.S.coins),
 maxHp:()=>100+sandbox.bossOathsDerived887().maxHp,
 REGION_LOOT:[['زغال روح','🔥'],['نی پژواک','🌫️']],
 bossRoomValid559:(r,zi,kind)=>r>=1&&r<=10&&zi>=1&&zi<=5&&
   (kind==='mini'||kind==='boss'),
 bossRoomReady:()=>true,
 showBossRoomGate:(r,zi,kind)=>{panel='<h2>اتاق</h2>'+
   '<div class="row"><button class="btn gold" onclick="enterBossRoom('+
   r+','+zi+',\''+kind+'\')">ورود</button></div>'},
 enterBossRoom:()=>{sandbox.scene='bossroom'},
 exitBossRoom:()=>{sandbox.scene='z2_1'},
 battleVictoryHooks:()=>{baseVictories++},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__bossOaths887.choices,3);
assert.equal(sandbox.S.bossOath887,null,'invalid oath sanitized');
sandbox.showBossRoomGate(2,1,'mini');
assert(panel.includes('سوگند اتاق باس'));
assert(panel.includes('سوگند پژواک باس'));
sandbox.chooseBossOath887(2,1,'mini','ember');
assert.equal(sandbox.bossOathsDerived887().physAtk,0,
 'oath stats are room-only before entry');
sandbox.enterBossRoom(2,1,'mini');
assert.equal(sandbox.S.bossOath887.active,1);
assert.equal(sandbox.bossOathsDerived887().physAtk,4);
assert.equal(sandbox.bossOathsDerived887().physDef,-2);
sandbox.battleVictoryHooks({bossRoom:{r:2,zi:1,kind:'mini'}});
assert.equal(baseVictories,1,'base boss victory still runs');
assert.equal(sandbox.S.coins,300,'ember adds 50% of 400 base chest');
assert.equal(sandbox.S.bossOath887,null,'oath ends on victory');
sandbox.scene='z2_1';
sandbox.chooseBossOath887(2,1,'mini','stone');
sandbox.enterBossRoom(2,1,'mini');
assert.equal(sandbox.bossOathsDerived887().maxHp,40);
sandbox.battleVictoryHooks({bossRoom:{r:2,zi:1,kind:'mini'}});
assert.equal(sandbox.S.hp,85,'stone restores 25% of oath max HP');
assert.equal(sandbox.S.loot.r2,2);
sandbox.scene='z2_1';
sandbox.chooseBossOath887(2,5,'boss','echo');
sandbox.enterBossRoom(2,5,'boss');
assert.equal(sandbox.bossOathsDerived887().dodge,3);
sandbox.exitBossRoom(true);
assert.equal(sandbox.S.bossOath887,null,'emergency exit breaks oath');
assert.equal(sandbox.bossOathsDerived887().dodge,0);
console.log('boss-oaths-v887 ok: three room-only oaths, real stats and victory spoils, no extra button');
