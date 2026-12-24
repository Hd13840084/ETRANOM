import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-living-v893.js','utf8');
const rich=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert(html.includes('outside-living-v893'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(html.includes('گربه بیرون شهر'));
assert(rich.includes("c.scene==='outside'"),'outside cats depth-sorted');
assert(rich.includes('lived-in yard: bench/barrel front band'));
assert(rich.includes('drawn yard lantern/flower/bench/barrel + gate lantern footprints'));
let panel='';
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000},npcs:[],CATS:[],SETTLE_ROW:{},
 outsidePlots:[{district:1,plot:1,house_type:3,hero_name:'سارا'},
  {district:2,plot:4,house_type:0,hero_name:'رضا'}],
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 IT:'<div class="item">',closeBtn:'<button>بستن</button>',
 fa:n=>String(n),hash:(a,b)=>((a*31+b)%100)/100,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,y:r.y+700+Math.floor((p-1)/10)*880}},
 myPlot:()=>null,tehranDay:()=>20000,
 openPanel:h=>{panel=h},npcPanel:()=>{panel='generic'}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__outsideLiving893.stallPanels,8);
assert.equal(sandbox.__outsideLiving893.plazaResidents,4);
assert.equal(sandbox.__outsideLiving893.districtResidents,10);
assert.equal(sandbox.npcs.length,14);
assert.equal(sandbox.CATS.length,3);
assert(sandbox.CATS.every(c=>c.scene==='outside'));
assert.equal(new Set(sandbox.npcs.map(n=>n.b.id)).size,14);
sandbox.npcPanel({id:'outside-stall-0'});
assert(panel.includes('غرفه نان'));
assert(panel.includes('کالای غرفه'));
assert(panel.includes('2 از ۱۰۰۰'));
assert(panel.includes('دارا نجار و مهرا معمار'));
assert(!panel.includes('خرید این')&&!panel.includes('onclick'),'no fake buy/spend');
sandbox.npcPanel({id:'outside-stall-7'});
assert(panel.includes('غرفه کتاب'));
const resident=sandbox.npcs.find(n=>n.b.id==='outside-resident-district-1');
sandbox.npcPanel(resident.b);
assert(panel.includes('1 از ۱۰۰'));
assert(panel.includes('نگهبان و سنگ راهنما'));
assert(panel.includes('پنج مرحله'));
const plaza=sandbox.npcs.find(n=>n.b.id==='outside-resident-plaza-0');
sandbox.npcPanel(plaza.b);
assert(panel.includes('رها'));
assert(panel.includes('روند خانه'));
console.log('outside-living-v893 ok: 8 stall panels, 4 plaza + 10 district residents, 3 cats, yard depth/collision, no fake buy/extra button');
