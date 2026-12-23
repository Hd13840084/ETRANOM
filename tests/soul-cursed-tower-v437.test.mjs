import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),t=read('assets/job-tower-v219.js');
assert.match(t,/v434 soul upgrade only on crossing/);
assert.match(t,/S\.souls>_soulBefore&&S\.souls%500===0/);
assert.match(t,/v435 cursed gear lasts full 50 battles/);
assert.match(t,/let _cursedJustDropped=false;const _soulBefore/);
assert.match(t,/if\(S\.cursed&&!_cursedJustDropped\)\{S\.cursed\.left--/);
assert.match(t,/v436 tower pick guard/);
assert.match(t,/Array\.isArray\(t\.choices\)\?t\.choices\[i\]:null/);
assert.match(t,/v437 mirror cap feedback/);
assert.match(idx,/soul-cursed-tower-v437/);
// behavior: crossing 500 upgrades once, staying at cap never re-upgrades
let souls=499,up=0;const win=()=>{const b=Math.min(1000000,souls);souls=Math.min(1000000,b+1);if(souls>b&&souls%500===0)up++};
win();assert.equal(up,1);souls=1000000;win();win();assert.equal(up,1);
console.log('soul-cursed-tower-v437 ok');
