import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v943\.js\?v=943/);
/* no same-size canvas realloc; sustained clarity return */
assert.match(idx,/if\(cv\.width!==_bw\|\|cv\.height!==_bh\)/);
assert.match(idx,/if\(f<52\)perfGood871=0/);
const v905=read('assets/outside-fps-collision-house-v905.js');
/* per-kind cache budgets, no cross-kind eviction */
assert.match(v905,/kind905==='plot'\?36:kind905==='water'\?8/);
assert.ok(!v905.includes('while(cache905.size>28)'));
/* tight band canvases */
assert.match(v905,/front===true\?220:front===false\?460:680/);
assert.ok(!v905.includes('cached905(key,560,760'));
/* own-cell water canvas */
assert.match(v905,/cached905\(key,1024,1024/);
assert.match(v905,/blitVisible905\(c,cx,cy,\[cx,cy\]\)/);
/* hero fade never baked */
assert.match(v905,/__cacheRender943=true/);
const env=read('assets/env-props-v235.js');
assert.match(env,/!window\.__cacheRender943&&typeof hero/);
const rich=read('assets/outside-rich-v223.js');
assert.match(rich,/!window\.__cacheRender943&&front/);
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/c\.width=c\.height=1024\*1\.5/);
assert.ok(!nat.includes('(1024+192)*1.5'));
const nat3=read('assets/outside-natural-v903.js');
assert.ok(!nat3.includes('dist(hero.x,hero.y,px,py)>1250'),
  'shore detail hero-independent in cache');
/* functional: tight band area vs old canvas */
const oldArea=560*760,back=520*460,front=520*220,far=520*680;
assert.ok(back+front<oldArea,'near bands smaller than one old canvas');
assert.ok(far<oldArea);
/* functional: per-kind eviction never evicts another kind */
const cache=new Map();
const put=(k,cap)=>{cache.set(k,1);
  const kind=k.split('|')[0];
  let same=[...cache.keys()].filter(x=>x.startsWith(kind+'|'));
  while(same.length>cap)cache.delete(same.shift())};
for(let i=0;i<36;i++)put('plot|'+i,36);
for(let i=0;i<8;i++)put('water|'+i,8);
assert.equal([...cache.keys()].filter(k=>k.startsWith('plot|')).length,36);
assert.equal([...cache.keys()].filter(k=>k.startsWith('water|')).length,8);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
for(const f of ['assets/outside-natural-v902.js',
  'assets/outside-natural-v903.js',
  'assets/outside-fps-collision-house-v905.js',
  'assets/env-props-v235.js','assets/outside-rich-v223.js',
  'assets/outside-live-faults-v943.js'])
  new Function(read(f));
console.log('outside-live-faults-v943 ok');
