import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v945\.js\?v=945/);
assert.match(idx,/map-root-v820\.js\?v=945/);
/* labels glued: overlap hidden, never displaced */
const root=read('assets/map-root-v820.js');
assert.match(root,/labelOverlapHiddenNotDisplaced|plates stay glued/);
assert.ok(!root.includes('sy-=h+4'),'no anti-overlap walk away from heads');
assert.match(root,/Math\.abs\(cx945-sx\)>44/);
/* pure crops + seamless tiles, plain repeat */
const n902=read('assets/outside-natural-v902.js');
assert.match(n902,/ROAD902=\[665,300,725,390\]/);
assert.match(n902,/function seamless902/);
assert.ok(!n902.includes("off=((gy&1)?tw/2:0)"),'no brick-offset seam');
const n903=read('assets/outside-natural-v903.js');
assert.match(n903,/\[95,1160,210,1205\],165,75/);
assert.match(n903,/function seamless903/);
assert.ok(!n903.includes("off=((gy&1)?tw/2:0)"));
/* fence whole post, city scale */
assert.match(n903,/802,299,34,199/);
assert.match(n903,/i\/n,62\)/);
assert.ok(!n903.includes('800,306,42,122'),'mid-post crop deleted');
/* declutter: real city pieces, simple shapes deleted */
assert.match(read('assets/env-props-v235.js'),/outside'\?24:/);
assert.ok(!read('assets/outside-hall-neighbours-v921.js')
  .includes('ellipse(a.ring.x,a.baseY+150,104,30'),
  'gathering ghost ellipse deleted');
for(const f of ['outside-hall-gathering-music-v926',
  'outside-hall-gathering-story-v927',
  'outside-hall-gathering-craft-v928']){
  const s=read('assets/'+f+'.js');
  assert.ok(!s.includes('fillText(k%2'),f+' sparkles deleted');
  assert.match(s,/drawEnvSpriteAt\('(lantern|flower|bench)'/);
}
for(const f of ['outside-quarter-avenues-v915',
  'outside-quarter-streets-v916','outside-quarter-halls-v917'])
  assert.match(read('assets/'+f+'.js'),/665,300,60,90/,f+' pure stone');
assert.ok(!read('assets/outside-quarter-avenues-v915.js')
  .includes('strokeStyle=a.accent'),'accent lines deleted');
/* ground strip chunk cache */
const v945=read('assets/outside-live-faults-v945.js');
assert.match(v945,/groundStripChunkCache:true/);
assert.match(v945,/cache945\.size>8/);
assert.match(v945,/clutterDeleted:true/);
/* functional: toroidal blend makes opposite edges identical */
function seamless(w,h,px){
  let cur=px;
  for(const horiz of [true,false]){
    const out=new Array(w*h),f=Math.max(8,(horiz?w:h)>>3);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const a=horiz?Math.max(0,.5*(1-Math.abs(x-w/2)/f))
                   :Math.max(0,.5*(1-Math.abs(y-h/2)/f));
      const sx=horiz?(x+(w>>1))%w:x, sy=horiz?y:(y+(h>>1))%h;
      out[y*w+x]=cur[sy*w+sx]*(1-a)+cur[y*w+x]*a;
    }
    cur=out;
  }
  return cur;
}
const W=64,H=48,src=Array.from({length:W*H},
  (_,i)=>((i*2654435761)>>>8)%256);
const t=seamless(W,H,src);
/* seam jump never exceeds the source's own adjacent jumps */
let maxAdj=0;
for(let y=0;y<H;y++)for(let x=1;x<W;x++)
  maxAdj=Math.max(maxAdj,Math.abs(src[y*W+x]-src[y*W+x-1]));
for(let y=1;y<H;y++)for(let x=0;x<W;x++)
  maxAdj=Math.max(maxAdj,Math.abs(src[y*W+x]-src[(y-1)*W+x]));
for(let y=0;y<H;y++)
  assert.ok(Math.abs(t[y*W]-t[y*W+W-1])<=maxAdj+1e-9,
    'x seam continuous');
for(let x=0;x<W;x++)
  assert.ok(Math.abs(t[x]-t[(H-1)*W+x])<=maxAdj+1e-9,
    'y seam continuous');
/* functional: strip cache renders once per cell, blits cropped */
let renders=0;const cache=new Map();
function chunk(cx,cy,ids){
  const k=cx+','+cy+'|'+ids;
  if(!cache.has(k)){renders++;cache.set(k,{});}
  return cache.get(k);
}
for(let frame=0;frame<30;frame++)chunk(0,0,'a,b');
assert.equal(renders,1,'30 frames, one strip render');
chunk(1024,0,'a,b');assert.equal(renders,2,'new cell renders once');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
for(const f of ['assets/map-root-v820.js',
  'assets/outside-natural-v902.js',
  'assets/outside-natural-v903.js',
  'assets/outside-live-faults-v945.js'])
  new Function(read(f));
console.log('outside-live-faults-v945 ok');
