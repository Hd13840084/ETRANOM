import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/region-seals-v872.js','utf8');
assert(html.includes('region-seals-v872')&&html.includes('FPS — • v885'));
assert(html.includes('assets/region-seals-v872.js?v=872'));
assert(html.includes('regionSealsDerived872'));
let panel='';
const sandbox={console,IT:'<div class="item">',
  REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1),icon:'◆'})),
  S:{regionChains:{2:{step:6},3:{step:3},10:{step:99}}},
  sourceQuestState830:()=>({step:4}),
  fa:n=>String(n),escHtml:s=>String(s),
  showBag:()=>{panel='<h2>کیف</h2><div class="row closeRow"></div>'},
  $:id=>id==='panel'?{get innerHTML(){return panel},
    set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(mod,sandbox);
assert.equal(sandbox.regionSeals872(1),4);
assert.equal(sandbox.regionSeals872(2),6);
assert.equal(sandbox.regionSeals872(10),6,'seals capped at 6');
const d=sandbox.regionSealsDerived872();
assert(d.maxHp>0&&d.maxMp>0&&d.physAtk>0&&d.crit>0);
sandbox.showBag();
for(const text of ['مهرهای تسلط منطقه‌ها','19 از ۶۰','مهر منطقه 2',
  '✅ کامل','منبع:','اثر همه مهرها'])
  assert(panel.includes(text),'seals bag missing: '+text);
assert.equal(sandbox.__regionSeals872.totalSeals,60);
assert.equal(sandbox.__regionSeals872.extraButton,false);
assert.equal(sandbox.__regionSeals872.newSql,false);
console.log('region-seals-v872 ok: 60 chain seals in bag, derived stats, no extra button');
