import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-hall-gathering-craft-v928\.js\?v=945"><\/script><script defer src="assets\/outside-live-faults-v929\.js\?v=933"><\/script>/);
for(const f of ['assets/map-root-v820.js?v=945',
  'assets/outside-natural-v902.js?v=950',
  'assets/outside-live-faults-v918.js?v=929',
  'assets/outside-hall-interiors-v919.js?v=933',
  'assets/outside-hall-neighbours-v921.js?v=945'])
  assert.ok(idx.includes(f),f);
const cache=read('assets/outside-live-faults-v918.js');
assert.match(cache,/return cache918\.slice\(\)/);
assert.match(read('assets/map-root-v820.js'),/seen929/);
assert.match(read('assets/outside-hall-neighbours-v921.js'),
  /v945 gathering ground ellipse deleted/);
assert.match(read('assets/outside-natural-v902.js'),
  /v950 larger lawn repeat, no checker grid/);
assert.match(read('assets/outside-hall-interiors-v919.js'),
  /v929 never through hall wall/);
const mod=read('assets/outside-live-faults-v929.js');
assert.match(mod,/depthCacheCopy:true/);
assert.match(mod,/tripleNamesFixed:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
/* functional: v918 cache + a pushing upper wrapper (the
   v919-v928 pattern) must not multiply entities per frame */
const ctx={window:{},console,scene:'outside',
  hero:{x:100,y:100},S:{},outsidePlots:[]};
ctx.window.__depthExtra852=()=>[{y:1,x:1,piece:true,f:()=>{}}];
vm.createContext(ctx);
vm.runInContext(cache,ctx);
const prev=ctx.window.__depthExtra852;
ctx.window.__depthExtra852=()=>{
  const out=prev();
  out.push({y:2,x:2,piece:true,f:()=>{}});
  return out;
};
for(let i=0;i<5;i++)
  assert.equal(ctx.window.__depthExtra852().length,2,
    'depth list must not grow per frame');
/* functional: v933 cheap viewport guard keeps near pieces, no cap */
const dup={y:5,x:5,piece:true,f:function drawA(){}};
const ctx2={window:{},console,scene:'outside',hero:{x:0,y:0}};
ctx2.window.__depthExtra852=()=>[dup,{...dup},
  {y:5,x:5,piece:true,f:function drawB(){}}];
vm.createContext(ctx2);
vm.runInContext(mod,ctx2);
assert.equal(ctx2.window.__depthExtra852().length,3);
assert.equal(ctx2.window.__outsideLiveFaults929.depthCap,0);
console.log('v929 ok');
