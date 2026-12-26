import fs from 'fs';import assert from 'assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
interior=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
races=fs.readFileSync('assets/races-balanced-v1412.js','utf8');
assert(idx.includes('etranom-v1420')&&idx.includes('assets/main.js?v=1420'));
assert(idx.includes("assets/main.js?v=1419' /* v1420 fallback"));
for(const m of ['city-interiors-v848','danger-separate-v1161','races-balanced-v1412'])
  assert(idx.includes(`assets/${m}.js?v=1420`),m);
assert(main.includes("BUILD='2026-12-26-etranom-v1420'"));
assert(sw.includes('etranom-assets-v1420'));
assert(danger.includes('_want1420')&&danger.includes('creation-after-toggle'));
assert(danger.includes('__nodeCanvasHidden1420')&&danger.includes('starts hidden, shown only in node scenes'));
assert(danger.includes('__nearFrameAt1420'));
assert(interior.includes('PAD1420=48')&&interior.includes('Math.abs(dx1420)>32'));
assert(main.includes('PAD1420=48')&&main.includes('__frameCost1420'));
assert(races.includes(">=47?'high':'medium'"));
for(const src of [main,danger,interior,races,sw])new Function(src.replace(/'use strict';/,''));
const inline=[...idx.matchAll(/<script(?![^>]*type="text\/plain")[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert(inline.length>=10);for(const sc of inline)new Function(sc);

// Executing test: plate overscan cache builds once across micro
// camera moves, blits shifted exact, rebuilds past 32px drift.
function fakeCtx(rec){return{setTransform:(...a)=>rec.push(['setTransform',...a]),
 clearRect:()=>{},save:()=>{},restore:()=>{},
 drawImage:(...a)=>rec.push(['drawImage',...a.slice(1)]),
 getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),imageSmoothingEnabled:true}}
function runCache(code,extra){
 const rec=[],paints=[];
 const document={createElement:()=>{const c={width:0,height:0,_ctx:fakeCtx(rec)};
   c.getContext=()=>c._ctx;return c}};
 const window={};
 const fn=new Function('document','window','cv','x','DPR','plateReady',
  'paintPlateView1415','interiorPhoto','paintBack862','viewBox',
  code+';return{drawPlateView:typeof drawPlateView!=="undefined"?drawPlateView:null,'+
  'drawBack862:typeof drawBack862!=="undefined"?drawBack862:null,'+
  'getViewBox:()=>viewBox,setViewBox:v=>{viewBox=v}}');
 return{rec,paints,api:fn(document,window,{width:768,height:432},fakeCtx(rec),0.4,
  ()=>true,(p,cam)=>paints.push({...cam}),()=>({}),()=>paints.push('back'),
  extra)};
}
const plateCode=main.slice(main.indexOf('let _plateCache1415'),
 main.indexOf('window.__safeEnt1286'));
{
 const{rec,paints,api}=runCache(plateCode,null);
 const photo={src:'p.webp'};
 const cam=x=>({x,y:500,viewW:1320,viewH:742,z:1.45});
 api.drawPlateView(photo,cam(700),2048,2000,'#000');
 api.drawPlateView(photo,cam(705),2048,2000,'#000'); // micro move: hit
 api.drawPlateView(photo,cam(710),2048,2000,'#000'); // still <32 backing px
 assert.equal(paints.length,1,'plate builds once across micro moves');
 const blits=rec.filter(r=>r[0]==='drawImage');
 assert.equal(blits.length,3);
 assert(Math.abs(blits[1][1]-(-48-5*1.45*0.4))<1e-9,'blit shifted exact');
 api.drawPlateView(photo,cam(900),2048,2000,'#000'); // past drift: rebuild
 assert.equal(paints.length,2,'plate rebuilds past drift');
 assert(paints[0].viewW>1320,'overscan painted wider than view');
}
// Executing test: interior backdrop same contract.
const backCode=interior.slice(interior.indexOf('let _backCache1414'),
 interior.indexOf('/* v1396 depth-piece'));
{
 const{rec,paints,api}=runCache(backCode,
  {x0:44,y0:200,x1:1364,y1:943,top:0,bot:0,z:1.45});
 const vb=x0=>({x0,y0:200,x1:x0+1320,y1:943,top:0,bot:0,z:1.45});
 api.setViewBox(vb(44));api.drawBack862({id:'market'},{});
 api.setViewBox(vb(49));api.drawBack862({id:'market'},{}); // micro: hit
 assert.equal(paints.length,1,'backdrop builds once across micro moves');
 api.setViewBox(vb(300));api.drawBack862({id:'market'},{}); // drift: rebuild
 assert.equal(paints.length,2,'backdrop rebuilds past drift');
}
// Overlay/node backing math: full-screen layer at DPR .4 is 6.25x fewer px.
assert(Math.round(1920*0.4)*Math.round(1080*0.4)<1920*1080/6);
console.log('v1420 PASS plate/backdrop overscan hits, overlay gate, inline',inline.length);
