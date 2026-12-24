import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/region-elixirs-v870.js','utf8');
assert(html.includes('region-elixirs-v870')&&html.includes('FPS — • v870'));
assert(html.includes('assets/region-elixirs-v870.js?v=870'));
assert(html.includes('regionElixirs:{}'));
let panel='';
const sandbox={console,IT:'<div class="item">',
 REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
 REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
 S:{hp:50,mp:10,loot:{r1:3,r10:12},regionElixirs:{bad:9,re2:2.8}},
 fa:n=>String(n),escHtml:s=>String(s),toast:()=>{},hud:()=>{},
 save:()=>{},beep:()=>{},clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
 maxHp:()=>100,maxMp:()=>50,battle:null,
 showCraft:()=>{panel='<h2>کوره</h2><div class="row closeRow"></div>'},
 showBag:()=>{panel='<h2>کیف</h2><div class="row closeRow"></div>'},
 $:id=>id==='panel'?{get innerHTML(){return panel},
   set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__regionElixirs870.items,10);
assert.equal(sandbox.__regionElixirs870.extraButton,false);
sandbox.showCraft();
assert(panel.includes('اکسیر منطقه‌ها'));
assert.equal(sandbox.S.regionElixirs.bad,undefined);
assert.equal(sandbox.S.regionElixirs.re2,2);
sandbox.craftRegionElixir870(1);
assert.equal(sandbox.S.loot.r1,0,'exact region material consumed');
assert.equal(sandbox.S.regionElixirs.re1,1);
sandbox.craftRegionElixir870(1);
assert.equal(sandbox.S.regionElixirs.re1,1,'missing material crafts nothing');
sandbox.drinkRegionElixir870(1);
assert.equal(sandbox.S.hp,78);
assert.equal(sandbox.S.mp,22);
assert.equal(sandbox.S.regionElixirs.re1,undefined);
sandbox.S.hp=100;sandbox.S.mp=50;
sandbox.drinkRegionElixir870(2);
assert.equal(sandbox.S.regionElixirs.re2,2,'full HP/MP never wastes elixir');
sandbox.S.hp=90;sandbox.battle={};
sandbox.drinkRegionElixir870(2);
assert.equal(sandbox.S.regionElixirs.re2,2,'battle turn cannot be skipped');
sandbox.battle=null;sandbox.showBag();
assert(panel.includes('اکسیر منطقه‌ها در کیف'));
console.log('region-elixirs-v870 ok: 10 physical-forge bag consumables, scaled HP/MP, waste guards, no extra button');
