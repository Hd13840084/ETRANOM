import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),map=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(!idx.includes('?v=1527'),'stale module cache-bust');
assert(idx.includes('danger-separate-v1161.js?v=1535'));
assert(main.includes("BUILD='2026-12-27-etranom-v1535'"));
assert(!main.includes('n.x,n.y)<28')&&!map.includes('n.x,n.y)<22'));
assert(main.includes('n.x,n.y)<26')&&map.includes('n.x,n.y)<26'));
console.log('cache-npc-v1533 PASS');
