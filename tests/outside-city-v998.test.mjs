import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
const js=read('assets/outside-city-v996.js');
const reset=read('assets/outside-reset-clash-v959.js');
/* Eron: houses/buildings exactly like Ash City, never a pasted
   picture. Root: v989 sprite rects carried transparent margins,
   so actual bodies floated above base/shadow (tower ~88px). */
assert.match(idx,/2026-12-24-outside-reset-clash-v1001/);
assert.match(idx,/outside-city-v996.js\?v=1001/);
assert.match(idx,/outside-sprites-v989.js\?v=999/);
assert.match(idx,/outside-reset-clash-v959.js\?v=999/);
for(const k of ['tightBodySprites998:true','groundJoin998:true',
  'foundationThreshold998:true','frontEnvOverlap998:true',
  'directionalContactShadow998:true',
  'pastedPictureDeleted998:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','clashFiveStage996:true',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
assert.ok(fs.existsSync('assets/outside-sprites-v999.webp'));
assert.ok(fs.statSync('assets/outside-sprites-v999.webp').size<
  fs.statSync('assets/outside-sprites-v989.webp').size,
  'tight atlas lighter than margin atlas');
assert.ok(reset.includes('tightBody998:true'));
assert.ok(reset.includes('(spec[2]*trim[2]-trim[0])/rect[2]'),
  'measured entrance moved onto tight body');
assert.ok(js.includes('drawHouse996(13,TX-30,TY)'),'new tower piece');
assert.ok(js.includes('drawHouse996(16,W/2,H-400)'),'new gate piece');
assert.ok(!js.includes('x.ellipse(cx+10,base+8,w*.42,17'),
  'flat ellipse shadow deleted');

/* metadata: every rect is the tight alpha body, margins removed */
const metaCtx={window:{}};metaCtx.window=metaCtx;
vm.createContext(metaCtx);
vm.runInContext(read('assets/outside-sprites-v989.js'),metaCtx);
const meta=metaCtx.__outsideSprites989;
assert.equal(meta.src,'assets/outside-sprites-v999.webp');
assert.equal(meta.tightBody998,true);
for(let i=1;i<=20;i++){
  const r=meta.rects['house'+i],t=meta.trims['house'+i];
  assert.ok(r&&t,'house'+i);
  assert.ok(r[2]<=t[2]&&r[3]<t[3],'tight house'+i);
  assert.ok(t[1]+r[3]>=t[3]-40,'body reaches base house'+i);
}
assert.equal(meta.rects.tower.slice(2).join(','),'280,614');
assert.equal(meta.trims.tower[3]-(meta.trims.tower[1]+614),114,
  'tower transparent bottom margin removed');
assert.equal(meta.rects.gate.slice(2).join(','),'210,231');

/* functional VM: ground join + front overlap draw, collision exact */
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const calls={env:[],house:[]};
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
  drawEnvSpriteAt:(type,x,y,size,seed)=>
    calls.env.push({type,x,y,size,seed}),
  __houseGeom980:type=>({spec:null,w:420,h:360,entrance:.5}),
  __drawActualHouse980:(type,cx,base,stage,frac)=>{
    calls.house.push({type,cx,base,stage});return true},
  window:{},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(read('assets/outside-sprites-v989.js'),ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api,'api published');
assert.equal(api.tightBodySprites998,true);
assert.equal(api.drawHouse(3,5000,3000),true);
assert.ok(calls.env.length>=2,'new house drawn with front env');
assert.ok(calls.env.length>=2,'front env overlap drawn');
for(const e of calls.env)
  assert.ok(Math.abs(e.x-5000)>=92,'entrance clear of front env');
calls.env.length=0;
assert.equal(api.drawHouse(3,5000,3000,2,.5),true);
assert.equal(calls.env.length,0,
  'construction stage design not covered by front env');
assert.equal(api.drawSprite('tower',9440,7028,0,640),true);
assert.equal(api.drawSprite('gate',10240,7708,0,348),true);
/* tower/gate collision matches tight drawn body, arch open */
assert.equal(api.solid(9440-120,6990),true,'tower body solid');
assert.equal(api.solid(9440-320,6990),false,'beside tower open');
assert.equal(api.solid(10240-120,7600),true,'gate side solid');
assert.equal(api.solid(10240,7600),false,'gate arch open');
assert.equal(api.solid(10240+260,7500),false,'beside gate open');
const a=api.hall(8,4);
assert.equal(api.solid(a.ring.x,a.ring.y),false,'hall ring open');
console.log('outside-city-v998 ok');
