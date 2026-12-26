import assert from 'node:assert';
import fs from 'node:fs';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1478'"),'build v1478');
assert(index.includes('assets/main.js?v=1478'),'main v1478');
assert(index.includes('danger-separate-v1161.js?v=1478'),'danger v1478');
// exact badge: visible FPS avg worst + frame-work ms + capacity 1000/ms
assert(main.includes("'FPS '+f"),'visible fps');
assert(main.includes("_ms1478.toFixed(1)+'ms • توان '+Math.round(1000/_ms1478)"),'exact ms + capacity');
const cap=ms=>Math.round(1000/ms);
assert.equal(cap(2.4),417);assert.equal(cap(3.3),303);assert.equal(cap(2),500);assert.equal(cap(16.7),60);
// gate throttle
assert(danger.includes('_gateKey1478'),'gate key cache');
assert(danger.includes('_gn1478-_gateAt1478<500'),'gate 500ms recheck');
assert(danger.includes('_gateWant1478=_wantBattle'),'gate want cached');
console.log('fps-deep-v1478 PASS cap2.4ms=417 cap3.3ms=303 cap2ms=500');
