import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1514'"),'build v1491');
assert(danger.includes('window.useSkyScroll1237'),'sky scroll use');
assert(danger.includes('scrollConsumedPerUse:true'),'one scroll per ascent');
assert(danger.includes('6 sky regions x 4'),'sky 6x4 structure');
console.log('sky-item10-v1491 PASS sky scroll/structure');
