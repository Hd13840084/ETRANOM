import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v936\.js\?v=936/);
assert.match(idx,/outside-natural-v902\.js\?v=950/);
/* plot entrance path: feathered on its own cached canvas,
   never destination-out on the main canvas per frame */
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/maskedPath902/);
const groundFn=nat.slice(nat.indexOf('drawRichPlotGround900=function'));
assert.ok(!groundFn.includes('destination-out'),
  'main canvas is never erased by plot ground');
assert.ok(!groundFn.includes('createLinearGradient'),
  'no per-frame gradient in plot ground');
/* functional: env props culled to camera, keys preserved,
   other scenes untouched */
const onCam={x:0,y:0,f:()=>{}};
const edge={x:700,y:400,f:()=>{}};
const far={x:900,y:0,f:()=>{}};
const below={x:0,y:900,f:()=>{}};
const rows=[onCam,edge,far,below];
rows.keys894=new Set(['a','b']);
const sandbox={console,Math,scene:'outside',
  envDepthEntities:()=>rows};
sandbox.window={};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(read('assets/outside-live-faults-v936.js'),sandbox);
const cam={x:0,y:0,viewW:1240,viewH:700};
const out=sandbox.envDepthEntities(cam);
assert.deepEqual([...out],[onCam,edge]);
assert.equal(out.keys894,rows.keys894);
assert.equal(sandbox.window.__outsideLiveFaults936
  .stats936().envCulled,2);
sandbox.scene='city';
assert.equal(sandbox.envDepthEntities(cam),rows);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-live-faults-v936 ok');
