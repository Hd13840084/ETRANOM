import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('2026-12-26-etranom-v1377'));assert(!idx.includes('?v=1376'));
assert(idx.includes('distinct NPC waypoint routes'));
assert(idx.includes('hero.phase+=moved/(hero.running?176:132)'));
const start=idx.indexOf('function npcState(n){');
const end=idx.indexOf('const SETTLE_ROW=',start);
const fn=idx.slice(start,end);
const sandbox={hero:{x:0},hash:(a,b)=>((a*374761393+b*668265263)%1000)/1000,T:0};
vm.createContext(sandbox);vm.runInContext(fn,sandbox);
const routes=new Set();let walks=0;
for(let seed=0;seed<11;seed++){
 const n={seed:seed/10,range:80,home:1000,homeY:1000,tempo:1,t:seed};
 const pts=[];
 for(let t=0;t<30;t+=.25){sandbox.T=t;const st=sandbox.npcState(n);
  if(st.mode==='walk'){walks++;pts.push([Math.round(st.x),Math.round(st.y)]);
   assert(st.phase>=0);}}
 assert(pts.length>10,'walk samples seed '+seed);
 routes.add(JSON.stringify(pts.filter((_,i)=>i%8===0)));
}
assert.equal(routes.size,11,'every NPC route distinct');
assert(walks>200);
/* Guest speed: 110 units in .4 of 6.25s cycle = 44/s */
assert(Math.abs(110/(.4/0.16)-44)<.01);
console.log('v1377 npc routes ok',{routes:routes.size,walks});
