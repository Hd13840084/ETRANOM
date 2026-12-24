import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/region-set-v873.js','utf8');
assert(html.includes('region-set-v873')&&html.includes('FPS — • v880'));
assert(html.includes('assets/region-set-v873.js?v=873'));
assert(html.includes('regionSetDerived873'));
let panel='';
const sandbox={console,IT:'<div class="item">',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1),icon:'◆'})),
  S:{regionGear:{owned:{'rg4-weapon':1,'rg4-armor':1,'rg4-charm':1,
    'rg2-weapon':1},equipped:{weapon:'rg4-weapon',armor:'rg4-armor',
    charm:'rg4-charm'}}},
  fa:n=>String(n),escHtml:s=>String(s),
  showBag:()=>{panel='<h2>کیف</h2><div class="row closeRow"></div>'},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(mod,sandbox);
assert.equal(sandbox.regionSet873(),4);
const d=sandbox.regionSetDerived873();
assert.deepEqual([d.physAtk,d.physDef,d.maxHp,d.maxMp,d.crit,d.dodge],
  [6,6,48,32,1,1]);
sandbox.S.regionGear.equipped.charm='rg2-charm';
assert.equal(sandbox.regionSet873(),0,'mixed set gives no bonus');
assert.equal(sandbox.regionSetDerived873().maxHp,0);
sandbox.S.regionGear.equipped.charm='rg4-charm';
sandbox.showBag();
for(const text of ['هم‌نوایی ست منطقه‌ها','ست فعال: منطقه 4',
  'ست منطقه 4','ساخته‌شده 3 از ۳','پوشیده 3 از ۳','هم‌نوایی فعال'])
  assert(panel.includes(text),'set bag missing: '+text);
assert.equal(sandbox.__regionSet873.regions,10);
assert.equal(sandbox.__regionSet873.extraButton,false);
assert.equal(sandbox.__regionSet873.newSql,false);
console.log('region-set-v873 ok: same-region 3-piece resonance in bag, derived stats, no extra button');
