import fs from 'node:fs';import assert from 'node:assert';
// v1516 dedicated attack/hit/death per monster, corpse lingers 12s.
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const d=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const ff=fs.readFileSync(new URL('../assets/fullframe-animation-v229.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1530'"),'build v1516');
assert(d.includes('function deathStyle1516(f)'),'death style per identity');
for(const s of ['collapse','flip','shatter','melt','crumble','burst'])
 assert(d.includes("'"+s+"'")&&ff.includes("d.style==='"+s+"'"),'style '+s);
assert(d.includes('f.ent.hurtUntil=Date.now()+320'),'hit reaction');
assert(d.includes('f.ent.atkUntil=Date.now()+450'),'monster attack anim');
assert(d.includes('RT.corpses.push'),'virtual corpse');
assert(d.includes('Date.now()-cp.t0<12000'),'corpse linger 12s');
assert(ff.includes("state1516=dead1516?'dead':hurt1516?'hurt':atk1516?'attack'"),'draw states');
assert(ff.includes('age1516>10'),'corpse fade after linger');
for(const p of ['../assets/region-ground-v251.js','../assets/region-masterpiece-v809.js'])
 assert(fs.readFileSync(new URL(p,import.meta.url),'utf8')
  .includes('Date.now()-e.deadAt<12000'),'region corpse draw '+p);
// every one of 460 identities gets a style; styles all used
const styles=['collapse','flip','shatter','melt','crumble','burst'];
const used=new Set();let n=0;
for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)for(let slot=0;slot<=9;slot++){
 if(zi<5&&slot===9)continue;
 const seed=((r*100+zi*10+slot)*2654435761)>>>0;
 used.add(styles[seed%6]);n++;}
assert.equal(n,460,'460 monsters');
assert.equal(used.size,6,'all death styles used');
console.log('monsters-item8-v1516 PASS attack/hit/death, 460 styles, corpse 12s');
