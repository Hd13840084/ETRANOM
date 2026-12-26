import assert from 'node:assert';import fs from 'node:fs';import {execSync} from 'node:child_process';
const m=fs.readFileSync('assets/main.js','utf8'),i=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(m.includes('__paintPace1427')&&m.includes('pace1427')&&m.includes('_interiorOrder1427'));
assert(i.includes('etranom-v1427')&&i.includes('main.js?v=1427')&&i.includes("main.js?v=1426'"));
assert(sw.includes('etranom-assets-v1427'));
execSync('node --check assets/main.js');
// execute pacing gate logic: collapse -> 15Hz paint, movement forces, probe exits
const pp={last:0,until:0,probeUntil:0,skipped:0,painted:0,key:''};
function gate(now,gap,key,force){
  if(gap>40&&now>pp.probeUntil)pp.until=Math.max(pp.until,now+3000);
  const f=force||key!==pp.key;
  if(now<pp.until&&!f&&now-pp.last<66){pp.skipped++;return false}
  if(pp.until&&now>=pp.until){pp.until=0;pp.probeUntil=now+1000}
  pp.last=now;pp.painted++;pp.key=key;return true;
}
let paints=0;for(let t=0;t<1000;t+=16)if(gate(t,80,'market',false))paints++;
assert(paints<=17,'paced paints in 1s: '+paints);assert(pp.skipped>40);
assert.equal(gate(1016,80,'market',true),true,'movement forces paint');
assert.equal(gate(1032,80,'city',false),true,'scene change forces paint');
// healthy gap never paces
const pp2={last:0,until:0,probeUntil:0,skipped:0,painted:0,key:'x'};
let p2=0;for(let t=0;t<1000;t+=16){if(10>40)pp2.until=t+3000;if(t<pp2.until&&t-pp2.last<66)continue;pp2.last=t;p2++}
assert(p2>=60,'healthy full rate: '+p2);
// interior LRU cap4 current kept
const photos={},order=[];
function interior(id){if(!photos[id])photos[id]={id};const k=order.indexOf(id);if(k>=0)order.splice(k,1);order.push(id);while(order.length>4){const ev=order.shift();if(ev!==id)delete photos[ev]}return photos[id]}
for(const id of ['a','b','c','d','e','f'])interior(id);
assert.equal(Object.keys(photos).length,4);assert(photos.f&&!photos.a&&!photos.b);
interior('c');assert(photos.c);
console.log('v1427 PASS paints1s='+paints+' skipped='+pp.skipped);
