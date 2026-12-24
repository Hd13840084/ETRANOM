import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),
reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8'),
col=fs.readFileSync('assets/collision-precise-v274.js','utf8'),
liv=fs.readFileSync('assets/living-monsters-v227.js','utf8'),
deep=fs.readFileSync('assets/deep-gate-v846.js','utf8'),
out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert(idx.includes('region-pieces-deep-boss-outside-v859'));
assert(reg.includes('measured plate pieces')&&reg.includes("[620,560,820,720,940,'tall']"));
assert(col.includes('SAME measured DEPTH table')&&!col.includes('pieces843=info.kind'));
assert(liv.includes('mini:[1024,410]'));
assert(deep.includes('duplicateCityArchDeleted859')&&!deep.includes('createRadialGradient'));
assert(out.includes('outGatePlate859')&&out.includes('575,18,245,222'));
console.log('region-pieces-deep-boss-outside-v859 ok');
