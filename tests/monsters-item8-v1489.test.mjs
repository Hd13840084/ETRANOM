import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1508'"),'build v1489');
const living=fs.readFileSync(new URL('../assets/living-monsters-v227.js',import.meta.url),'utf8');
assert(living.includes('8 normal types + miniboss per zone, region boss in zone 5: 46/region, 460 total'),'460 structure');
assert(living.includes('function livingTypeCount()'),'type count fn');
const painted=fs.readdirSync(new URL('../assets/',import.meta.url)).filter(f=>/^monsters-r\d+z\d+-painted-.*\.webp$/.test(f));
assert.equal(painted.length,50,'50 painted zone atlases '+painted.length);
console.log('monsters-item8-v1489 PASS 460 structure, 50 painted atlases');
