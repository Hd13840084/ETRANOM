import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/dungeon-blessings-v884.js','utf8');
assert(html.includes('dungeon-blessings-v884'));
assert(html.includes('FPS — • v886'));
assert(html.includes('dungeonBlessingsDerived884'));
assert(html.includes('deep:null,deepEvent:null'));
let panel='',waves=0;
const sandbox={console,IT:'<div class="item">',
 DUNGEONS:Array.from({length:10},(_,i)=>['سیاه‌چال '+(i+1),'🕳️']),
 S:{hp:50,mp:10,deep:{run:{r:3,wave:3,blessings:['bad','bad']}}},
 fa:n=>String(n),escHtml:s=>String(s),toast:()=>{},hud:()=>{},
 save:()=>{},beep:()=>{},clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 maxHp:()=>100+sandbox.dungeonBlessingsDerived884().maxHp,
 maxMp:()=>50+sandbox.dungeonBlessingsDerived884().maxMp,
 deepState:()=>sandbox.S.deep,
 showDeep:()=>{panel='<h2>ژرفا</h2><div class="row closeRow"></div>'},
 deepWave:()=>{waves++},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__dungeonBlessings884.choices,3);
assert.equal(sandbox.dungeonBlessingsDerived884().physAtk,0);
assert.deepEqual(sandbox.S.deep.run.blessings,[],
 'invalid and duplicate blessings are sanitized');
sandbox.deepWave();
assert.equal(waves,0,'wave 3 cannot start before first blessing');
sandbox.showDeep();
assert(panel.includes('برکت‌های ژرفا'));
assert(panel.includes('برکت سنگ ژرفا'));
sandbox.chooseDungeonBlessing884('flame');
assert.deepEqual(sandbox.S.deep.run.blessings,['flame']);
assert.equal(sandbox.dungeonBlessingsDerived884().physAtk,5);
sandbox.deepWave();
assert.equal(waves,1,'chosen blessing opens next wave');
sandbox.S.deep.run.wave=5;
sandbox.deepWave();
assert.equal(waves,1,'wave 5 cannot start before second blessing');
sandbox.chooseDungeonBlessing884('flame');
assert.equal(sandbox.S.deep.run.blessings.length,1,
 'same blessing cannot be chosen twice');
sandbox.chooseDungeonBlessing884('stone');
assert.equal(sandbox.dungeonBlessingsDerived884().physDef,5);
assert.equal(sandbox.dungeonBlessingsDerived884().maxHp,35);
assert.equal(sandbox.S.hp,77,'stone restores 20% of blessed max HP');
sandbox.S.deep.run=null;
assert.equal(sandbox.dungeonBlessingsDerived884().physAtk,0,
 'blessings end with the dungeon run');
console.log('dungeon-blessings-v884 ok: choices after waves 2 and 4, real hero stats, run-only, no extra button');
