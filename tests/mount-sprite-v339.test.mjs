import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
assert(idx.includes('mount-sprite-v339'));assert(!idx.includes('?v=338'));
for(const b of ['[1,4,6]','[8,1,0]','[4,3,1]','[10,5,6]'])assert(m.includes(b),b);
assert(m.includes('mountSprite(k)'));assert(m.includes('__mountSprite339'));
assert(!m.includes("h+=IT+v[0]+' <b>'"));
console.log('mount sprite v339 ok');
