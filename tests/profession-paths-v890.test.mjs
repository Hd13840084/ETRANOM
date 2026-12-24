import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/profession-paths-v890.js','utf8');
assert(html.includes('profession-paths-v890'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(html.includes('professionPathsDerived890'));
assert(html.includes('prof:null,ach:null,profPath890:null'));
let panel='',toasts=[];
const professions={herb:{lv:1,xp:0},mine:{lv:1,xp:0},hunt:{lv:1,xp:0},
 fish:{lv:1,xp:0},smith:{lv:1,xp:0},scribe:{lv:1,xp:0}};
const sandbox={console,IT:'<div class="item">',battle:null,
 S:{prof:professions,profPath890:'bad'},
 PROFESSIONS:{herb:[],mine:[],hunt:[],fish:[],smith:[],scribe:[]},
 fa:n=>String(n),toast:m=>toasts.push(m),save:()=>{},beep:()=>{},
 profState:()=>sandbox.S.prof,
 showAchProf:()=>{panel='<h2>حرفه‌ها</h2><h3>🛠️ حرفه‌ها (هر کار ۲۰ توان)</h3>'},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__professionPaths890.paths,3);
assert.equal(sandbox.S.profPath890,undefined,'invalid path sanitized');
sandbox.showAchProf();
assert(panel.includes('مسیر استادی حرفه'));
assert(panel.includes('استادی اخگرساز'));
sandbox.chooseProfessionPath890('ember');
assert.equal(sandbox.S.profPath890,undefined,'10 earned levels required');
assert(toasts.at(-1).includes('۱۰ سطح'));
professions.herb.lv=11;
sandbox.chooseProfessionPath890('ember');
assert.equal(sandbox.professionPathsDerived890().physAtk,1);
assert.equal(sandbox.professionPathsDerived890().crit,1);
professions.mine.lv=21;
sandbox.chooseProfessionPath890('root');
assert.equal(sandbox.professionPathsDerived890().physDef,2);
assert.equal(sandbox.professionPathsDerived890().maxHp,50);
professions.hunt.lv=81;professions.fish.lv=41;
sandbox.chooseProfessionPath890('echo');
assert.equal(sandbox.professionPathsDerived890().maxMp,80);
assert.equal(sandbox.professionPathsDerived890().accuracy,4);
assert.equal(sandbox.professionPathsDerived890().dodge,2);
sandbox.battle={};
sandbox.chooseProfessionPath890('ember');
assert.equal(sandbox.S.profPath890,'echo','no path change in battle');
sandbox.battle=null;
for(const p of Object.values(professions))p.lv=1;
assert.equal(sandbox.professionPathsDerived890().maxMp,0,'unearned path sanitized');
assert.equal(sandbox.S.profPath890,undefined);
console.log('profession-paths-v890 ok: three Toren profession disciplines, earned-level tiers, hero stats, no extra button');
const settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const cityIn=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const mapRoot=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(html.includes('hero.y,96,hero.dir'));
assert(html.includes('perfScale<.4?160:90'));
assert(html.includes('routing sidesteps instead of cancelling'));
assert(settle.includes("guest:[.38,.90]"));
assert(settle.includes('spawn at own exit'));
assert(cityIn.includes('spawn at exit'));
assert(mapRoot.includes('entrance corridor fits hero footprint'));
assert(mapRoot.includes('badge mismatch retries promptly'));
