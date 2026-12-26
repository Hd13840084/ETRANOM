import fs from 'node:fs';import assert from 'node:assert';
const i=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/main.js','utf8');
assert(i.includes('perf-low1422')&&i.includes('filter:none!important')&&i.includes('content-visibility:hidden'));
assert(m.includes("classList.toggle('perf-low1422'")&&m.includes('etranom-v1422'));
// syntax via node --check in stage
console.log('v1422 PASS');
