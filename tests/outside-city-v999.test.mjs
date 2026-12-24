import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
const js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1001/);
assert.match(idx,/outside-city-v996\.js\?v=1001/);
assert.match(idx,/outside-sprites-v989\.js\?v=999/);
for(const k of ['featheredCityMask999:true',
  'partialDecorDeleted999:true','doorAlignedRoad999:true',
  'straightBridge999:true','deckOnlyWater999:true',
  'uprightFence999:true','labelOnce999:true',
  'minimapTagOnce999:true','exactChunkBlit999:true',
  'fpsCache999:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','clashFiveStage996:true',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
assert.ok(fs.existsSync('assets/outside-sprites-v999.webp'));
assert.ok(fs.existsSync('assets/outside-bridge-v999.webp'));
assert.ok(js.includes('assets/outside-bridge-v999.webp'));
assert.ok(!js.includes('ix1-ix0+2'),'no stretched chunk seam');
assert.ok(js.includes('DECOR_TYPES=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,18,20]'),
  'partial roof/market decor deleted');
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const labels=[];
const ctx={
  console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:2048,y:2325,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},
  fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:(x,y,text)=>labels.push(text),
  toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024},
  plateReady:()=>true,loadPlate:(img)=>img,
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>
    typeof p==='string'?()=>{}:undefined,set:()=>true}),
  drawEnvSpriteAt:()=>{},
  __houseGeom980:type=>({spec:null,w:420,h:360,entrance:.5}),
  __drawActualHouse980:()=>true,
  window:{},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(read('assets/outside-sprites-v989.js'),ctx);
assert.equal(ctx.__outsideSprites989.src,
  'assets/outside-sprites-v999.webp');
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
const types=new Set();
for(let q=1;q<=5;q++)for(const side of[-1,1]){
  const b=api.building(1,q,side);types.add(b.type);
  assert.ok(b.type!==15&&b.type!==17,'full house only');
}
assert.equal(types.size,10,'ten distinct decorative houses');
/* bridge deck open, water beside deck closed, rail solid */
assert.equal(api.onBridge(2048,2325),true);
assert.equal(api.inWater(2048,2325),false);
assert.equal(api.inWater(2048+105,2325),true,
  'canal beside deck is not walkable');
assert.equal(api.solid(2048+112,2325),true,'rail solid');
assert.equal(api.solid(2048,2325),false,'deck centre open');
/* duplicate label once per frame */
api.drawBridge(2048,2325,560);
api.drawBridge(2048,2325,560);
assert.equal(labels.filter(t=>t.includes('پل')).length,1);
/* upright fence side solid, gate open */
const pos=api.plotPos(8,canonical(8)[0]);
assert.equal(api.solid(pos.x-400,pos.y),true,'fence side solid');
assert.equal(api.solid(pos.x,pos.y+250),false,'fence gate open');
console.log('outside-city-v999 ok');
