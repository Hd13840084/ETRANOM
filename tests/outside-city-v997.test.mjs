import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
const js=read('assets/outside-city-v996.js');
const rich=read('assets/outside-rich-v223.js');
/* v997 live faults: bridge oval rotated/canal edge/centre blocked,
   FPS 2, ghost stalls, label/minimap mismatch, ground seams,
   NPC collision. Whole outside stays deleted/redesigned like
   Ash City + 3 settlements, polished sprite houses/tower, stage
   design at that stage start only, Clash five-stage, 10 plots
   per district, connected distinct districts, gaps open, no
   invisible wall, no extra button, no new SQL. */
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/outside-city-v996.js\?v=1002/);
for(const k of ['bridgeWoodSprite997:true',
  'bridgeCentreOpen997:true','canalWave997:true',
  'propsOffBridge997:true','npcOffCanal997:true',
  'stallKeeperBehindStall997:true',
  'ghostStallShadowDeleted997:true','groundSeam997:true',
  'layoutCache997:true','npcSpatial997:true',
  'minimapWindowAligned997:true','chunkIdlePrefetch997:true',
  'plotsPerDistrict996:10','stageDesignAtStageStart996:true',
  'clashFiveStage996:true','extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
assert.ok(fs.existsSync('assets/outside-bridge-v999.webp'));
assert.ok(fs.existsSync('assets/outside-ground-stone-v997.webp'));
assert.ok(fs.existsSync('assets/outside-ground-water-v997.webp'));
assert.ok(js.includes("assets/outside-bridge-v999.webp"));
assert.ok(js.includes("outside-ground-stone-v997.webp"));
assert.ok(js.includes("outside-ground-water-v997.webp"));
/* bridge draw: no rotation, no oval sprite patch */
const bridgeFn=js.slice(js.indexOf('function drawBridge996'),
  js.indexOf('/* complete joined fence'));
assert.ok(!bridgeFn.includes('rotate'),'bridge never rotated');
assert.ok(!bridgeFn.includes('spriteMeta.rects.bridge'),
  'old oval bridge crop deleted');
/* ghost stall: shadow only after plate ready */
const stallFn=rich.slice(rich.indexOf('function drawPlazaStall864'),
  rich.indexOf('function drawPlazaFountain864'));
assert.ok(stallFn.indexOf('plateReady')<
  stallFn.indexOf('outShadow'),'no shadow without stall body');
/* minimap static + dot share quantized window */
assert.ok(js.includes('Math.round((hero.x-vw/2)/200)*200'));
assert.ok(js.includes("const key=d+'|'+qa.quarter+'|'+wx0+'|'+wy0"));
/* functional VM */
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={
  console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:10240,y:7248,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},
  fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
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
  window:{},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api,'api published');
/* every canal bridge centre open, rails solid, water solid */
for(const d of [1,2,6,7,9]){
  const r=api.rect(d),cy=r.y+2325;
  for(const bx of [650,2048,3446]){
    assert.equal(api.solid(r.x+bx,cy),false,
      'bridge centre open d'+d+' bx'+bx);
    assert.equal(api.onBridge(r.x+bx,cy),true);
    assert.equal(api.inWater(r.x+bx,cy),false);
  }
  assert.equal(api.solid(r.x+2048+132,cy),true,'avenue rail solid');
  assert.equal(api.solid(r.x+650+90,cy),true,'plot rail solid');
  assert.equal(api.solid(r.x+1200,cy),true,'canal water solid');
  assert.equal(api.inWater(r.x+1200,cy),true);
  /* no q3 prop in canal or on bridge deck */
  for(const pr of api.props(d,3)){
    assert.ok(Math.abs(pr.y-cy)>=150,
      'prop off canal d'+d+' '+pr.type+' y'+pr.y);
  }
}
/* layout cache: same props array, no per-frame rebuild */
assert.equal(api.props(7,3),api.props(7,3));
assert.equal(api.hall(8,4),api.hall(8,4));
assert.equal(api.building(8,4,-1),api.building(8,4,-1));
/* spawn/hall/seams still open, fence still solid */
assert.equal(api.solid(10240,7248),false,'spawn open');
assert.equal(api.solid(4096,810),false,'district seam open');
{
  const a=api.hall(8,4);
  assert.equal(api.solid(a.ring.x,a.ring.y),false,'hall ring open');
  ctx.hero.x=a.ring.x;ctx.hero.y=a.ring.y;
  assert.equal(api.near().type,'outsideHallEnter919');
}
console.log('outside-city-v997 ok');
