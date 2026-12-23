import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.ok(!idx.includes('?v=287'),'stale script cache version');
assert.match(idx,/Object\.keys\(labelW\)\.length>=240/,'label cache unbounded');

const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
assert.match(full,/fpsSamples\.splice\(0,fpsSamples\.length-600\)/);
assert.ok(!full.includes('fpsSamples.shift()'),'per-frame array shift remains');

const env=fs.readFileSync('assets/fps-env-cache-v258.js','utf8');
assert.match(env,/while\(cache\.size>=96\)/);
assert.ok(!env.includes('cache.clear()'),'env cache still clears all cells');

/* Execute the band cache with counting canvas stubs. Different source
   heights must not collide, repeated frames must hit, and size is capped. */
let made=0,blits=0;
const ctx={save(){},restore(){},beginPath(){},ellipse(){},fill(){},
  drawImage(){blits++}};
const sandbox={console,window:{},x:ctx,scene:'city',hero:{x:0,y:0},
  document:{createElement(){made++;return{width:0,height:0,
    getContext:()=>({drawImage(){}})}}},
  drawSpriteBands(){throw Error('old band renderer')},
  drawFrame(){},spawnLiving:r=>[],T:0};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('assets/fps-ground-monster-v236.js','utf8'),sandbox);
const img={src:'sheet.webp'};
sandbox.drawSpriteBands(img,0,0,100,100,0,0,100,100,0,2,0);
sandbox.drawSpriteBands(img,0,0,100,100,0,0,100,100,0,2,0);
assert.equal(made,1,'same frame rebuilt');
sandbox.drawSpriteBands(img,0,0,100,80,0,0,100,100,0,2,0);
assert.equal(made,2,'different source height reused wrong frame');
for(let i=0;i<260;i++)
  sandbox.drawSpriteBands(img,i*10,0,100,100,0,0,100,100,i/16,2,0);
const report=sandbox.window.__bandCacheReport();
assert.ok(report.size<=192,'band cache exceeds cap: '+report.size);
assert.equal(report.max,192);
assert.equal(report.keyIncludesSourceRect,true);
assert.ok(blits>=263);
console.log('env-depth-v289 ok: bounded LRU band/env/label caches + batch FPS trim');
