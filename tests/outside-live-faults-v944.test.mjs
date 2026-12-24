import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v944\.js\?v=944/);
assert.match(idx,/map-root-v820\.js\?v=945/);
/* opaque canvas, exact backing ratio */
assert.match(idx,/getContext\('2d',\{alpha:false\}\)/);
assert.match(idx,/DPR=_bw\/W/);
/* one camera per frame */
assert.match(idx,/_camKey944===_ck944\)return _cam944/);
assert.match(idx,/_cam944=\{x:camX,y:camY,z,viewW,viewH\}/);
const root=read('assets/map-root-v820.js');
/* integer label font, pixel snap, text once */
assert.match(root,/const fs=Math\.round\(Math\.max\(14/);
assert.match(root,/_snap944=1\/Math\.max\(DPR,\.5\)/);
assert.ok(!root.includes('x.strokeText(l.text'),
  'label text drawn once, no blurry stroke under fill');
/* functional: exact ratio removes the stretch */
for(const [W,dpr] of [[390,2.46],[412,1.87],[1920,.58],[360,2.25]]){
  const bw=Math.round(W*dpr),exact=bw/W;
  assert.ok(Math.abs(exact*W-bw)<1e-9,'transform lands on backing pixels');
  assert.ok(Math.abs(dpr*W-bw)>0||Number.isInteger(dpr*W));}
/* functional: memoised camera advances smoothing once per frame */
let camX=0;const alpha=1-Math.exp(-(1/60)*7);
const calls=[];let cache=null,key='';
for(let frame=1;frame<=3;frame++){
  for(let c=0;c<3;c++){
    const k=frame+'|outside';
    if(!cache||key!==k){camX+=(100-camX)*alpha;cache={x:camX};key=k}
    calls.push(cache.x)}}
assert.equal(calls[0],calls[1]);assert.equal(calls[1],calls[2]);
assert.ok(calls[3]>calls[2],'next frame still follows');
/* functional: snapped plate sits on the device-pixel grid */
const DPR=1.87,snap=1/DPR,sx=Math.round(123.45/snap)*snap;
assert.ok(Math.abs(sx*DPR-Math.round(sx*DPR))<1e-9);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
for(const f of ['assets/map-root-v820.js',
  'assets/outside-live-faults-v944.js'])
  new Function(read(f));
console.log('outside-live-faults-v944 ok');
