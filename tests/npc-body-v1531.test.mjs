import assert from 'node:assert';import fs from 'node:fs';
const main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes('npcStateRaw1531')&&main.includes('__cityBody993(st.x,st.y)'));
assert(main.includes('st.y=t.body.base+26'));
assert(main.includes("BUILD='2026-12-27-etranom-v1533'"));
console.log('npc-body-v1533 PASS');
