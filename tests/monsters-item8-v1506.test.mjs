import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const main=fs.readFileSync('assets/main.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1510'"),'build v1506');
assert(idx.includes('monster-distinct-unified-v313.js?v=1510'),'v313 cache-bust so renamed table actually loads');
// Real code path in load order: monsters-all -> living -> v313 wrapper.
// Root cause was the v313 extraNames table itself: 7 duplicated names,
// 451/460 distinct live, undoing the v1497 base-layer fix.
const ctx={console,Image:class{},loadPlate:im=>im,
  fa:n=>String(n),r1DistinctCell:(zi,slot)=>({zi,slot})};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ['monsters-all-v215.js','living-monsters-v227.js',
  'monster-distinct-unified-v313.js']){
  let src=fs.readFileSync('assets/'+f,'utf8');
  if(f.startsWith('living'))src=src.slice(0,src.indexOf('const livingByScene'));
  vm.runInContext(src,ctx,{filename:f});
}
const names=new Set(),drops=new Set();let n=0,mini=0,boss=0;
for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)
  for(let s=0;s<(zi===5?10:9);s++){
    const d=ctx.livingMonsterDef(r,zi,s);assert(d,`def r${r}z${zi}s${s}`);
    n++;names.add(d.name);drops.add(d.drop);
    if(d.rank==='miniboss')mini++;if(d.rank==='boss')boss++;
  }
assert.equal(n,460,'460 types');
assert.equal(names.size,460,'460 distinct monster names');
assert.equal(drops.size,460,'460 distinct drop names');
assert.equal(mini,50,'50 minibosses');assert.equal(boss,10,'10 region bosses');
// renamed extras are region-flavoured; base/source names kept
assert.equal(ctx.livingMonsterDef(8,2,5).name,'دیو گدازه کوچک');
assert.equal(ctx.livingMonsterDef(1,2,5).name,'دیو آتش کوچک');
assert.equal(ctx.livingMonsterDef(6,2,0).name,'خفاش بلوربال');
console.log('monsters-item8-v1506 PASS 460/460 distinct names+drops via real path');
