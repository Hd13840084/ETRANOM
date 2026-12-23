import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),env=read('assets/env-props-v235.js');
assert(/2026-12-24-[a-z-]+-v\d+/.test(idx));

assert(env.includes('v573 settlements rich like screenshot'));
assert(env.includes('v574 region entrance + boss-door lanterns'));
assert(env.includes('v575 outside plaza ring like screenshot'));
assert(env.includes("SETTLEMENTS[scene]?28:28"));
assert(env.includes("scene==='outside'?20"));
assert(env.includes('independentEntities:true'));
console.log('rich-settlements-regions-outside-v575 ok');
