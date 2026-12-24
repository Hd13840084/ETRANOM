import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1005/);
assert.match(idx,/outside-city-v996\.js\?v=1005/);
assert.ok(!idx.includes('outside-sprites-v989'),
  'old Ash City/settlement sprite atlas not loaded outside');
assert.ok(!js.includes('__outsideSprites989'),
  'outside code never reads city sprite atlas');
for(const k of ['stageTruth1005:true',
  'stageFoundationOnly1005:true','stageFrameOnly1005:true',
  'stageWallsNoRoof1005:true','stageLabelOnStage1005:true',
  'cityAtlasOutside1005:false','bridgeDeckToRails1005:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:1000,y:900,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},outsidePlots:[],fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024,src:'env'},
  plateReady:()=>true,
  loadPlate:(img,src)=>{img.src=src;return img},
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      p==='createLinearGradient'?()=>({addColorStop(){}}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>typeof p==='string'?()=>{}:undefined,
    set:()=>true}),
  drawEnvSpriteAt:()=>{},window:{}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
/* stage truth for all 20 types: foundation, frame, walls,
   roof/body, complete -- no future-stage leak in the source */
const FOUNDATION=[4,5,6,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
const FRAME=[1,2,3,4,4,6,6,8,9,10,11,12,13,14,14,13,12,18,18,20];
for(let t=1;t<=20;t++){
  assert.equal(api.stagePiece(t,1).source,
    'foundation'+FOUNDATION[t-1],'stage1 foundation type '+t);
  assert.equal(api.stagePiece(t,2).source,
    'frame'+FRAME[t-1],'stage2 frame type '+t);
  if(t!==1&&t!==9)
    assert.equal(api.stagePiece(t,3).source,'walls'+t,
      'stage3 own walls type '+t);
  assert.equal(api.stagePiece(t,4).source,'own'+t+'s4',
    'stage4 roof/body type '+t);
  assert.equal(api.stagePiece(t,5).source,'own'+t+'s5',
    'stage5 complete type '+t);
  for(let s=1;s<=5;s++){
    const h=api.stageHeight(t,s);
    assert.ok(h>60&&h<760,'stage height '+t+'/'+s+' '+h);
  }
  /* foundation/frame/walls never taller than the finished house
     by a scale jump, and walls sit below the roof stage */
  assert.ok(api.stageHeight(t,3)<=api.stageHeight(t,4)+16,
    'walls below roof type '+t);
  assert.ok(api.stageWidth(t,5)>200,'final width type '+t);
}
/* every approved piece still draws, every type and stage */
ctx.hero.x=100;ctx.hero.y=100;
for(let t=1;t<=20;t++)for(let s=0;s<5;s++)
  assert.equal(api.drawHouse(t,3000,3000,s,.5),true,
    'draw stage '+t+'/'+s);
/* bridge deck open exactly to drawn rails, water beside closed */
{
  const r=api.rect(8),cy=r.y+2325,ax=r.x+2048;
  assert.equal(api.onBridge(ax,cy),true,'avenue deck centre');
  assert.equal(api.onBridge(ax+108,cy),true,'deck to rail');
  assert.equal(api.inWater(ax+108,cy),false,'no water on deck');
  assert.equal(api.inWater(ax+150,cy),true,'water beside rail');
  assert.equal(api.onBridge(r.x+650+80,cy),true,'plot deck to rail');
  assert.equal(api.inWater(r.x+650+130,cy),true,
    'water beside plot bridge');
  assert.equal(api.solid(ax+112,cy),true,'avenue rail solid');
  assert.equal(api.solid(ax,cy),false,'avenue deck centre open');
}
console.log('outside-city-v1005 ok');
