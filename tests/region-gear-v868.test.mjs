import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/region-gear-v868.js','utf8');
assert(html.includes('region-gear-v868')&&html.includes('FPS — • v890'));
assert(html.includes('assets/region-gear-v868.js?v=868'));
assert(html.includes('regionGearDerived868'));
assert(html.includes('v868 region gear sanitized'));
let panel='';
const sandbox={console,IT:'<div class="item">',closeBtn:'<div class="row closeRow"></div>',
 REGIONS:Array.from({length:10},(_,i)=>({name:'منطقه '+(i+1)})),
 REGION_LOOT:Array.from({length:10},(_,i)=>['ماده '+(i+1),'◆',10+i]),
 S:{loot:{r2:12,named:{'دراپ باس 2':1}},regionGear:{owned:{bad:1},equipped:{weapon:'bad'}}},
 fa:n=>String(n),escHtml:s=>String(s),toast:()=>{},hud:()=>{},save:()=>{},beep:()=>{},
 refreshHeroStats:()=>{},livingMonsterDef:r=>({drop:'دراپ باس '+r}),
 showCraft:()=>{panel='<h2>کوره</h2><div class="row closeRow"></div>'},
 showBag:()=>{panel='<h2>کیف</h2><div class="row closeRow"></div>'},
 $:id=>id==='panel'?{get innerHTML(){return panel},set innerHTML(v){panel=v}}:null};
sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(js,sandbox);
assert.equal(sandbox.__regionGear868.items,30);
assert.equal(sandbox.__regionGear868.extraButton,false);
sandbox.showCraft();
assert(panel.includes('ست تجهیزات منطقه‌ها')&&panel.includes('سلاح ماده 2'));
sandbox.craftRegionGear868(2,'weapon');
assert.equal(sandbox.S.loot.r2,0,'weapon consumes exactly 12 region material');
assert.equal(sandbox.S.regionGear.owned['rg2-weapon'],1);
assert.equal(sandbox.S.regionGear.equipped.weapon,'rg2-weapon');
assert(sandbox.regionGearDerived868().physAtk>0);
sandbox.craftRegionGear868(2,'weapon');
assert.equal(sandbox.S.loot.r2,0,'owned item cannot consume material again');
sandbox.S.loot.r2=8;
sandbox.craftRegionGear868(2,'charm');
assert.equal(sandbox.S.loot.r2,0);
assert.equal(sandbox.S.loot.named['دراپ باس 2'],undefined,'boss named drop consumed once');
sandbox.equipRegionGear868('rg2-weapon');
assert.equal(sandbox.S.regionGear.equipped.weapon,undefined);
sandbox.showBag();
assert(panel.includes('تجهیزات منطقه‌ها در کیف')&&panel.includes('نشان منطقه 2'));
console.log('region-gear-v868 ok: 10 regions x weapon armor charm, physical forge recipes, boss named drop, bag equip stats, no extra button');
