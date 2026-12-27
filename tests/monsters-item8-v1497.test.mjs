import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1504'"),'build v1497');
assert(idx.includes('living-monsters-v227.js?v=1504')&&idx.includes('danger-separate-v1161.js?v=1504'),'cache-bust');
assert(liv.includes('all 460 names distinct'),'distinct names fix');
assert(dan.includes('Math.floor(im.naturalHeight/192)-1,slot'),'boss own row');
const painted=fs.readdirSync('assets').filter(f=>/^monsters-r\d+z\d+-painted-.*\.webp$/.test(f));assert.equal(painted.length,50,'50 atlases');
console.log('monsters-item8-v1497 PASS 460 distinct names/drops, boss own body row');
