import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const s=fs.readFileSync(new URL('../assets/anim-skill-item-v1429.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1532'"),'build v1519');
assert(s.includes('_hitUntil1519=now+420'),'hero hit 420ms');
assert(s.includes('hitP*9'),'hero recoil');
assert(s.includes("x.strokeStyle='#ff5252'"),'impact ring');
console.log('anim-item5-v1519 PASS');
