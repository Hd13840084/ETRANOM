import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert.match(idx,/outside-soft-complete-v591/);assert.ok(!idx.includes('?v=587'),'stale cache');
for(const m of[/v588 district borders feather/,/v589 waterfall tapered/,/v589 river bridge tapered/,/v590 ruins tapered/,/v591 fence tapered/,/v591 house stone foundation/])assert.match(out,m);
for(const bad of['x.fillRect(wx+i*72-24','x.fillRect(r7.x+200,by-95','x.fillRect(px+i*170-38','x.fillRect(px-42,py-500','x.fillRect(cx-34,cy-250','x.fillRect(q.x-size*.40'])assert.ok(!out.includes(bad),bad);
console.log('outside-soft-complete-v591 ok');
