import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/ruin-boons-v886.js','utf8');
assert(html.includes('ruin-boons-v886'));
assert(html.includes('FPS — • v888'));
assert(html.includes('ruinBoonsDerived886'));
let panel='',explores=0,day=100;
const sandbox={console,IT:'<div class="item">',
 S:{lv:10,hp:50,mp:10,sourceDeep:{ruinsStage:1,ruinBoonDay:100,
   ruinBoonEarned:9,ruinBoons:['bad','bad','ember','memory']}},
 fa:n=>String(n),toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 maxHp:()=>100+sandbox.ruinBoonsDerived886().maxHp,
 maxMp:()=>50+sandbox.ruinBoonsDerived886().maxMp,
 tehranDay:()=>day,
 sourceDeepState830:()=>sandbox.S.sourceDeep,
 showDeep:()=>{panel='<h2>ژرفا</h2><div class="row closeRow"></div>'},
 sourceRuins830:()=>{explores++;
   const d=sandbox.S.sourceDeep;
   d.ruinsStage=d.ruinsStage>=4?0:d.ruinsStage+1;},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__ruinBoons886.choices,4);
assert.equal(sandbox.__ruinBoons886.choiceStages.join(','),'2,4');
assert.equal(sandbox.S.sourceDeep.ruinBoonEarned,2);
assert.equal(sandbox.S.sourceDeep.ruinBoons.join(','),'ember,memory',
 'invalid and duplicate boons are sanitized');
sandbox.S.sourceDeep.ruinBoons=[];sandbox.S.sourceDeep.ruinBoonEarned=0;
sandbox.sourceRuins830();
assert.equal(explores,1,'stage 2 exploration runs');
assert.equal(sandbox.S.sourceDeep.ruinsStage,2);
assert.equal(sandbox.S.sourceDeep.ruinBoonEarned,1);
sandbox.sourceRuins830();
assert.equal(explores,1,'stage 3 cannot start before first boon');
sandbox.showDeep();
assert(panel.includes('موهبت‌های خرابه‌های ریشه‌پوش'));
assert(panel.includes('موهبت نخ کهن ویرانه'));
sandbox.chooseRuinBoon886('ember');
assert.equal(sandbox.ruinBoonsDerived886().physAtk,3);
assert.equal(sandbox.ruinBoonsDerived886().crit,2);
sandbox.sourceRuins830();sandbox.sourceRuins830();
assert.equal(explores,3,'stages 3 and 4 run after first choice');
assert.equal(sandbox.S.sourceDeep.ruinBoonEarned,2);
sandbox.sourceRuins830();
assert.equal(explores,3,'stage 5 cannot start before second boon');
sandbox.chooseRuinBoon886('ember');
assert.equal(sandbox.S.sourceDeep.ruinBoons.length,1,
 'same boon cannot be chosen twice today');
sandbox.chooseRuinBoon886('rootstone');
assert.equal(sandbox.ruinBoonsDerived886().physDef,3);
assert.equal(sandbox.ruinBoonsDerived886().maxHp,30);
assert.equal(sandbox.S.hp,70,'rootstone restores 15% of boon max HP');
sandbox.sourceRuins830();
assert.equal(explores,4,'chosen second boon opens stage 5');
day=101;
assert.equal(sandbox.ruinBoonsDerived886().physAtk,0,
 'boons end next Tehran day');
assert.equal(sandbox.S.sourceDeep.ruinBoons.length,0);
console.log('ruin-boons-v886 ok: choices after stages 2 and 4, real hero stats, Tehran-day only, no extra button');
