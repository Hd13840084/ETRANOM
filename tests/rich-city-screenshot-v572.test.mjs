import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),env=read('assets/env-props-v235.js');
assert(/2026-12-24-[a-z-]+-v\d+/.test(idx));

assert(env.includes('v565 screenshot-exact fountain ring'));
assert(env.includes('v566 hedge + flower rows'));
assert(env.includes('v570 settlement centre ring'));
assert(env.includes("scene==='city'?30"));
assert(env.includes('independentEntities:true'));
console.log('rich-city-screenshot-v572 ok');
