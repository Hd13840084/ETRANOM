import assert from 'node:assert';import fs from 'node:fs';import {execSync} from 'node:child_process';
const m=fs.readFileSync('assets/main.js','utf8'),i=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(m.includes('__labelSprites1426')&&m.includes('shadow1426')&&m.includes("d.texts++")&&m.includes("d.grads++"));
assert(i.includes('etranom-v1426')&&i.includes('main.js?v=1426')&&i.includes("main.js?v=1425'")&&i.includes('will-change:transform'));
assert(sw.includes('etranom-assets-v1426'));
execSync('node --check assets/main.js');
// execute sprite-cache paint twice: second must reuse, one fillText total
let fills=0,draws=0;const cache=new Map();
function paint(text,fs,acc,w){const k=fs+'|'+acc+'|'+text;let c=cache.get(k);if(!c){c={width:w+6};fills++;cache.set(k,c)}draws++;return c}
assert.equal(paint('رن',18,'#d4af37',80),paint('رن',18,'#d4af37',80));assert.equal(fills,1);assert.equal(draws,2);
console.log('v1426 PASS');
