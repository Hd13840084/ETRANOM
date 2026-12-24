import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/mount-training-v889.js','utf8');
assert(html.includes('mount-training-v889'));
assert(html.includes('FPS — • v890'));
assert(html.includes('mountTrainingDerived889'));
assert(html.includes('mounts:null,mountRental:null'));
let panel='',toasts=[];
const sandbox={console,IT:'<div class="item">',battle:null,
 S:{mounts:{owned:{ash_horse:1},equipped:'ash_horse',training889:'bad'},
    counters:{wins:150}},
 MOUNTS:{ash_horse:['🐴','اسب خاکستر',1000,1.25]},
 fa:n=>String(n),toast:m=>toasts.push(m),save:()=>{},beep:()=>{},
 mountState:()=>sandbox.S.mounts,
 mountSpeedFactor:()=>sandbox.S.mounts.equipped?1.25:1,
 showMailMountStory:async()=>{panel='<h2>مرکب</h2><h3>📖 روایت تاج خاکستر</h3>'},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__mountTraining889.paths,3);
assert.equal(sandbox.S.mounts.training889,undefined,'invalid training sanitized');
await sandbox.showMailMountStory();
assert(panel.includes('آموزش مرکب روحی'));
assert(panel.includes('آموزش باد خاکستر'));
sandbox.S.counters.wins=9;
sandbox.chooseMountTraining889('swift');
assert.equal(sandbox.S.mounts.training889,undefined,'10 wins required');
assert(toasts.at(-1).includes('۱۰ پیروزی'));
sandbox.S.counters.wins=150;
sandbox.chooseMountTraining889('swift');
assert.equal(sandbox.mountTrainingDerived889().dodge,2);
assert(Math.abs(sandbox.mountSpeedFactor()-1.3625)<1e-9,'swift tier 3 speed +9%');
sandbox.chooseMountTraining889('guard');
assert.equal(sandbox.mountTrainingDerived889().physDef,3);
assert.equal(sandbox.mountTrainingDerived889().maxHp,60);
sandbox.S.counters.wins=400;
sandbox.chooseMountTraining889('spirit');
assert.equal(sandbox.mountTrainingDerived889().maxMp,60);
assert.equal(sandbox.mountTrainingDerived889().accuracy,4);
assert.equal(sandbox.mountTrainingDerived889().dodge,2);
sandbox.S.mounts.equipped=null;
assert.equal(sandbox.mountTrainingDerived889().maxMp,0,'dismounted training inactive');
assert.equal(sandbox.mountSpeedFactor(),1);
sandbox.S.mounts.equipped='ash_horse';
sandbox.battle={};
sandbox.chooseMountTraining889('swift');
assert.equal(sandbox.S.mounts.training889,'spirit','no training change in battle');
console.log('mount-training-v889 ok: three Mira soul-mount disciplines, victory tiers, equipped-only speed and hero stats, no extra button');
