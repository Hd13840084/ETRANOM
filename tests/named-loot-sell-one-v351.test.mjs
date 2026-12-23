import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('named-loot-sell-one-v351'));assert(idx.includes('function sellNamedOne'));
assert(idx.includes('function showBag'));assert(idx.includes('فروش یکی'));assert(!idx.includes('openPanelById'));
console.log('named-loot-sell-one-v351 ok');
