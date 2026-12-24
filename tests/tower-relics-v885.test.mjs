import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/tower-relics-v885.js','utf8');
assert(html.includes('tower-relics-v885'));
assert(html.includes('FPS — • v886'));
assert(html.includes('towerRelicsDerived885'));
assert(html.includes('deep:null,deepEvent:null'));
let panel='',fights=0;
const sandbox={console,IT:'<div class="item">',
 S:{hp:50,mp:10,deep:{towerFloor:4,towerRelics:['bad','bad','sun','root']}},
 fa:n=>String(n),toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 maxHp:()=>100+sandbox.towerRelicsDerived885().maxHp,
 maxMp:()=>50+sandbox.towerRelicsDerived885().maxMp,
 deepState:()=>sandbox.S.deep,
 showDeep:()=>{panel='<h2>ژرفا</h2><div class="row closeRow"></div>'},
 sourceTower830:()=>{fights++},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__towerRelics885.choices,4);
assert.equal(sandbox.__towerRelics885.choiceFloors.join(','),'4,8,12,16');
assert.equal(sandbox.towerRelicsDerived885().physAtk,0);
assert.equal(sandbox.S.deep.towerRelics.length,0,
 'invalid, duplicate and unearned relics are sanitized');
sandbox.S.deep.towerFloor=5;
sandbox.sourceTower830();
assert.equal(fights,0,'floor 5 cannot start before first relic');
sandbox.showDeep();
assert(panel.includes('یادگارهای برج باستانی'));
assert(panel.includes('یادگار باد برج'));
sandbox.chooseTowerRelic885('sun');
assert.equal(sandbox.S.deep.towerRelics.join(','),'sun');
assert.equal(sandbox.towerRelicsDerived885().physAtk,3);
assert.equal(sandbox.towerRelicsDerived885().crit,2);
sandbox.sourceTower830();
assert.equal(fights,1,'chosen relic opens floor 5');
sandbox.S.deep.towerFloor=9;
sandbox.sourceTower830();
assert.equal(fights,1,'floor 9 cannot start before second relic');
sandbox.chooseTowerRelic885('sun');
assert.equal(sandbox.S.deep.towerRelics.length,1,
 'same relic cannot be chosen twice');
sandbox.chooseTowerRelic885('root');
assert.equal(sandbox.towerRelicsDerived885().physDef,3);
assert.equal(sandbox.towerRelicsDerived885().maxHp,30);
assert.equal(sandbox.S.hp,70,'root restores 15% of relic max HP');
sandbox.S.deep.towerFloor=17;
sandbox.S.deep.towerRelics=['sun','root','moon'];
sandbox.chooseTowerRelic885('wind');
assert.equal(sandbox.towerRelicsDerived885().speed,3);
assert.equal(sandbox.towerRelicsDerived885().regenMp,1);
sandbox.S.deep.towerFloor=0;
assert.equal(sandbox.towerRelicsDerived885().physAtk,0,
 'relics end with the tower climb');
assert.equal(sandbox.S.deep.towerRelics.length,0);
console.log('tower-relics-v885 ok: choices after boss floors 4/8/12/16, real hero stats, climb-only, no extra button');
