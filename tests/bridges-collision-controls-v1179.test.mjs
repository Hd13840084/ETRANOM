import fs from 'node:fs';import assert from 'node:assert';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const src=read('assets/outside-city-v996.js');
const idx=read('index.html');
const build959=read('assets/outside-reset-clash-v959.js');
const fn=(name,next)=>{
  const i=src.indexOf('function '+name),j=src.indexOf('function '+next,i);
  assert(i>0&&j>i,name);return src.slice(i,j);
};
// execute shipped bridge geometry + water + fence collision
const code=`
const DW=4096,DH=4054,W=20480,H=8108,CANAL_Y=2325;
const WATER_DISTRICTS=new Set([1,2,3,4,5,6,7,8,9,10]);
const BRIDGES1011=[650,1370,DW/2,2726,3446];
function rect996(d){const col=(d-1)%5,row=Math.floor((d-1)/5);
  return{x:col*DW,y:row*DH,w:DW,h:DH}}
function districtAt996(px,py){const col=Math.min(4,Math.max(0,
  Math.floor(px/DW)));return (py<DH?0:1)*5+col+1}
${fn('bridgeKind1022','bridgeGeom1011')}
${fn('bridgeGeom1011','bridgeRoute1020')}
${fn('canalHalf997','bridgeReady996')}
function bridgeReady996(){return true}
${fn('onBridge996','inWater996')}
${fn('inWater996','props996')}
${fn('segDist996','fenceSolid996')}
${fn('fenceSolid996','bodySolid996')}
${fn('bridgeCamber1024','bridgeLift1025')}
return{bridgeGeom1011,onBridge996,inWater996,fenceSolid996,
  bridgeCamber1024,BRIDGES1011,rect996,CANAL_Y};`;
const A=new Function(code)();
let bridges=0;
for(let d=1;d<=10;d++){
  const r=A.rect996(d),cy=r.y+A.CANAL_Y;
  for(const bx of A.BRIDGES1011){
    bridges++;
    const g=A.bridgeGeom1011(bx),x=r.x+bx;
    // straight centre crossable both thresholds + mid arch
    for(const dy of[-g.len/2+4,0,g.len/2-4])
      assert(!A.inWater996(x,cy+dy),`d${d} bx${bx} centre dy${dy}`);
    // drawn deck corner beside rail end is deck, not water
    assert(A.onBridge996(x+g.half-2,cy+g.len/2-4),'deck corner');
    assert(!A.inWater996(x+g.half-2,cy+g.len/2-4),'corner not water');
    // water beside deck closed
    assert(A.inWater996(x+g.half+40,cy),'water beside closed');
    // arch: zero thresholds, peak centre, symmetric
    assert.equal(A.bridgeCamber1024(g.len,-g.len/2,g.kind),0);
    assert.equal(A.bridgeCamber1024(g.len,g.len/2,g.kind),0);
    assert(A.bridgeCamber1024(g.len,0,g.kind)>=26,'arch peak');
    assert(Math.abs(A.bridgeCamber1024(g.len,-40,g.kind)-
      A.bridgeCamber1024(g.len,40,g.kind))<1e-9,'arch symmetric');
  }
}
assert.equal(bridges,50,'50 bridges');
// fence gate openings exact drawn inner edges
const q={x:1000,y:1000};
assert(!A.fenceSolid996(1000-69,1250,q,false,false,null),'front gate open to post');
assert(A.fenceSolid996(1000-80,1250,q,false,false,null),'gate post solid');
assert(!A.fenceSolid996(1000-121,1170,q,true,false,'front'),'wide gate open');
assert(A.fenceSolid996(1000-132,1170,q,true,false,'front'),'wide post solid');
assert(!A.fenceSolid996(1000-123,760,q,false,true,'back'),'back gate open');
assert(A.fenceSolid996(1000-132,760,q,false,true,'back'),'back post solid');
assert(A.fenceSolid996(600,1000,q,false,false,null),'side fence solid');
assert(!A.fenceSolid996(1000,1000,q,false,false,null),'yard centre open');
// sign posts, prop fallback, click entrance, minimap seam glyphs
for(const s of ['signDy1179','pr.r>0 /* v1179','p.r>0 /* v1179',
  'prevFree1179','dd1179 of districts','bodies1179'])
  assert(src.includes(s),'missing '+s);
assert(idx.includes('moveTarget=null; /* v1179 touching joystick'),
  'joystick overrides click at once');
// Eron 19:31: no Clash word in player-visible building text
assert(!build959.includes('کلش'),'no kalash in building panels');
assert(!idx.includes('کلش')&&!src.includes('کلش'),'no kalash visible');
assert(!/مثل کلش|ساخت‌وساز کلش/.test(build959));
assert(build959.includes('buildClock964'),'build clock renamed');
// version: meta+BUILD+all142, slug without clash
assert(idx.includes('etranom-build" content="2026-12-25-etranom-v1179"'));
assert(idx.includes("BUILD='2026-12-25-etranom-v1179'"));
assert.equal((idx.match(/\?v=1179/g)||[]).length,142,'142 assets v1179');
console.log('bridges-collision-controls-v1179 ALL PASS bridges=50');
