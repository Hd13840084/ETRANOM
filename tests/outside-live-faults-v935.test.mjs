import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-live-faults-v942/);
assert.match(idx,/outside-live-faults-v935\.js\?v=935/);
assert.match(idx,/outside-quarter-avenues-v915\.js\?v=941/);
assert.match(idx,/outside-quarter-streets-v916\.js\?v=941/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=941/);
assert.match(idx,/outside-hall-neighbours-v921\.js\?v=935/);
for(const f of ['assets/outside-quarter-avenues-v915.js',
  'assets/outside-quarter-streets-v916.js',
  'assets/outside-quarter-halls-v917.js',
  'assets/outside-hall-neighbours-v921.js'])
  assert.match(read(f),/gx0:/,f+' carries real ground bounds');
/* functional: off-camera ground culled, long visible strip and
   normal entities and boundless ground kept */
const body={y:0,x:0,f:()=>{}};
const farGround={y:-1e9+1,x:0,gx0:-100,gx1:100,gy0:5000,gy1:5200,f:()=>{}};
const longStreet={y:-1e9+2,x:9000,gx0:-4000,gx1:9000,gy0:-60,gy1:60,f:()=>{}};
const boundless={y:-1e9+3,x:9000,f:()=>{}};
const sandbox={console,Math,scene:'outside',
  hero:{x:0,y:0},S:{zoom:1},W:900,H:1600};
sandbox.window={__depthExtra852:()=>[body,farGround,longStreet,boundless]};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(read('assets/outside-live-faults-v935.js'),sandbox);
const out=sandbox.window.__depthExtra852();
assert.equal(out.length,3);assert.equal(out[0],body);assert.equal(out[1],longStreet);assert.equal(out[2],boundless);
assert.equal(sandbox.window.__outsideLiveFaults935.stats935().groundCulled,1);
sandbox.scene='city';
assert.equal(sandbox.window.__depthExtra852().length,4);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-live-faults-v935 ok');
