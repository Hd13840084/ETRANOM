import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/companion-paths-v888.js','utf8');
assert(html.includes('companion-paths-v888'));
assert(html.includes('FPS — • v888'));
assert(html.includes('companionPathsDerived888'));
assert(html.includes("path888:['fang','guard','spirit'].includes(c.path888)"));
let panel='',toasts=[];
const sandbox={console,IT:'<div class="item">',battle:null,
 S:{companion:{kind:'ember',bond:120,lv:10,xp:0,name:'اخگر',path888:'bad'}},
 COMPANIONS:{ember:{icon:'🦊',name:'روباه اخگر'}},
 fa:n=>String(n),toast:m=>toasts.push(m),save:()=>{},beep:()=>{},
 companionInfo:()=>({...sandbox.S.companion,power:40}),
 showCompanion:()=>{panel='<h2>هم‌روح</h2><div class="row closeRow"></div>'},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__companionPaths888.paths,3);
assert.equal(sandbox.S.companion.path888,undefined,'invalid path sanitized');
sandbox.showCompanion();
assert(panel.includes('مسیر پیوند هم‌روح'));
assert(panel.includes('مسیر روح پژواک'));
sandbox.S.companion.bond=24;
sandbox.chooseCompanionPath888('fang');
assert.equal(sandbox.S.companion.path888,undefined,'bond 25 required');
assert(toasts.at(-1).includes('پیوند ۲۵'));
sandbox.S.companion.bond=120;
sandbox.chooseCompanionPath888('fang');
assert.equal(sandbox.companionInfo().pathTier888,3);
assert.equal(sandbox.companionInfo().power,52,'fang tier 3 raises action power 30%');
assert.equal(sandbox.companionPathsDerived888().physAtk,3);
assert.equal(sandbox.companionPathsDerived888().crit,3);
sandbox.chooseCompanionPath888('guard');
assert.equal(sandbox.companionInfo().power,47,'guard tier 3 raises action power 18%');
assert.equal(sandbox.companionPathsDerived888().physDef,3);
assert.equal(sandbox.companionPathsDerived888().maxHp,45);
sandbox.S.companion.bond=300;
sandbox.chooseCompanionPath888('spirit');
assert.equal(sandbox.companionPathsDerived888().maxMp,48);
assert.equal(sandbox.companionPathsDerived888().accuracy,4);
assert.equal(sandbox.companionPathsDerived888().dodge,2);
sandbox.battle={};
sandbox.chooseCompanionPath888('fang');
assert.equal(sandbox.S.companion.path888,'spirit','no path change in battle');
console.log('companion-paths-v888 ok: three Mira bond paths, real companion power and hero stats, no extra button');
