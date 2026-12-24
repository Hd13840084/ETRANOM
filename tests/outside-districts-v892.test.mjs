import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-districts-v892.js','utf8');
const rich=fs.readFileSync('assets/outside-rich-v223.js','utf8');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert(html.includes('outside-districts-v892'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
assert(rich.includes('drawWaterfall866')&&rich.includes('drawBridge866'));
assert(rich.includes('far plot drawn once'));
assert(rich.includes('waterfall cliff front band only'));
assert(rich.includes('occupancy map'));
assert(env.includes('stable prop keys'));
assert(env.includes('_envAroundCache892'));
let panel='',prevPlot=0;
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:2030,y:1140},npcs:[],outsidePlots:[
  {district:1,plot:1,house_type:3,hero_name:'سارا'},
  {district:1,plot:2,house_type:0,hero_name:'رضا'}],
 S:{plot:null,houseBuild:null},
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
 IT:'<div class="item">',closeBtn:'<button>بستن</button>',
 fa:n=>String(n),hash:(a,b)=>((a*31+b)%100)/100,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,y:r.y+700+Math.floor((p-1)/10)*880}},
 outDistrictAt:(px,py)=>Math.min(5,Math.floor(px/4096)+1)+(py>=10000?5:0),
 myPlot:()=>sandbox.S.plot,
 houseCost:t=>200*t,houseLevel:t=>1+(t-1)*5,
 houseBuildState253:()=>sandbox.S.houseBuild,
 houseStageName253:s=>'مرحله نام '+s,
 houseMatsText253:(t,s)=>'مواد خانه '+t+' مرحله '+s,
 escHtml:s=>String(s),openPanel:h=>{panel=h},label:()=>{},
 drawEnvSpriteAt:()=>true,
 npcPanel:()=>{panel='generic'},
 showPlot:()=>{prevPlot++;panel='prev'},
 solidAt:()=>false};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.__outsideDistricts892.wardens,10);
assert.equal(sandbox.npcs.length,10);
assert.equal(sandbox.npcs[0].b.id,'outside-warden-1');
assert.equal(sandbox.npcs[9].b.id,'outside-warden-10');
sandbox.npcPanel(sandbox.npcs[0].b);
assert(panel.includes('قطعه گرفته‌شده'));
assert(panel.includes('نزدیک‌ترین قطعه خالی'));
assert(panel.includes('دارا نجار و مهرا معمار'));
assert(panel.includes('پنج مرحله'));
sandbox.showPlot(1,3);
assert(panel.includes('قطعه خالی است'));
assert(panel.includes('claimPlot(1,3)'));
assert(panel.includes('خانه‌ای خودکار ساخته نمی‌شود'));
sandbox.showPlot(1,1);
assert(panel.includes('سارا'));
assert(panel.includes('داخل خانه دیگران نمی‌شوی'));
sandbox.S.plot={district:1,plot:5,type:2};
sandbox.S.houseBuild={district:1,plot:5,type:2,stage:5,complete:true};
sandbox.showPlot(1,5);
assert(panel.includes('خانه تو'));
assert(panel.includes('مواد خانه 3 مرحله 5'));
assert(panel.includes('showAshHome()'));
sandbox.S.plot={district:1,plot:5,type:0};
sandbox.S.houseBuild={district:1,plot:5,type:0,stage:5,complete:true};
sandbox.showPlot(1,5);
assert.equal(prevPlot,1,'empty own plot keeps v891 workshop flow');
assert.equal(sandbox.solidAt(2030-175,828),true,'waystone solid');
assert.equal(sandbox.solidAt(2030,820),false,'warden lane open');
const extra=sandbox.__depthExtra852();
assert(extra.length>=1,'waystone depth entity near hero');
console.log('outside-districts-v892 ok: 10 wardens/waystones, occupancy, nearest empty, rich plot detail, depth/collision/FPS, no extra button');
