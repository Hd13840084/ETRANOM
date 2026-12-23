import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/fast-entry-settlement-interiors-v760/);assert.ok(!idx.includes('?v=720'));
assert.match(idx,/guestOf721/);assert.match(idx,/type:'guest721'/);
assert.match(idx,/keeper daily line rotates by Tehran day/);
assert.match(idx,/designV721Applied:true/);
// behavioural: extract identity helpers
const _a=idx.indexOf('const hash721');const seg=idx.slice(_a,idx.indexOf('function event(',_a));
const buildings=idx.split('\n').filter(l=>/^\{id:'/.test(l)&&l.includes('sec:[')).map(l=>{
  const id=l.match(/id:'([a-z-]+)'/)[1],npc=l.match(/npc:'([^']+)'/)[1];
  const sec=[...l.match(/sec:\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1]);
  return{id,npc,sec,settlement:/^(grain|root|iron)-/.test(id)?'x':undefined}});
assert.equal(buildings.length,27,'27 buildings '+buildings.length);
let curB=null;
const INDOOR={};for(const b of buildings)if(!b.settlement)INDOOR[b.id]={keeper:[704,1180],guest:[430,1250]};
const fn=new Function('INDOOR','tehranDay','let curB=null;'+seg.replace('const indoorSize=','const indoorSize721=')+
  ';return{hash721,guestOf721,indoorSize:indoorSize721,setCurB:v=>{curB=v}}');
const {guestOf721,indoorSize,setCurB}=fn(INDOOR,()=>1);
const guests=new Set(),places=new Set();
for(const b of buildings){
  const g=guestOf721(b);assert.ok(g.name&&g.role.includes(b.sec[0])||g.role.length>3);
  assert.ok(g.line.includes(b.npc));guests.add(g.name+'|'+g.role);
  setCurB(b);const z=indoorSize();
  assert.ok(z.keeper[1]>800&&z.keeper[1]<1430,b.id+' keeper below counter, above exit zone');
  assert.ok(Math.abs(z.guest[0]-z.cx)>120,b.id+' guest off exit lane');
  assert.ok(z.guest[1]>1150&&z.guest[1]<1430,b.id+' guest reachable');
  if(b.settlement)places.add(z.keeper.join(',')+'/'+z.guest.join(','));
}
assert.ok(guests.size>=20,'distinct guest identities '+guests.size);
assert.ok(places.size>=12,'distinct settlement indoor places '+places.size);
console.log('guest-errands-v7\d\d ok guests='+guests.size+' places='+places.size);
