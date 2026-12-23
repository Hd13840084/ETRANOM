import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert.match(idx,/outside-landmark-soft-v587/);assert.ok(!idx.includes('?v=583'),'stale cache');
for(const m of[/v584 district lanes wavy/,/v585 dock tapered/,/v585 farm curved/,/v585 plaza stall tapered/,/v586 return gate integrated/,/v587 plot fence rounded/])assert.match(out,m);
assert.ok(!out.includes("x.fillRect(Math.max(r.x,vx0),y-46"),'hard lane gone');
assert.ok(!out.includes("x.strokeRect(q.x-185,q.y-165,370,330)"),'hard fence gone');
assert.ok(!out.includes("x.fillRect(gx-190,gy-330,72,350)"),'hard gate gone');
console.log('outside-landmark-soft-v587 ok');
