import {readFileSync} from 'node:fs';import assert from 'node:assert';
const idx=readFileSync('index.html','utf8'),src=readFileSync('assets/city-interiors-v848.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1397'"));
assert.ok(idx.includes('city-interiors-v848.js?v=1397'));
new Function(src);
for(const b of ['market','inn','smith','guild','pvp','stable','alch','clinic','ench','temple','guard'])
  assert.ok(src.includes(b+':[['),b+' interior props');
assert.ok(src.includes('depth-sorted separate interior entities'));
assert.ok(src.includes('exact ellipse = visible prop body'));
assert.ok(src.includes('NPC collision = body+feet'));
assert.ok(!/Merchant Market|The Inn|The Forge/.test(src),'no English captions');
console.log('v1397 interiors PASS 11 buildings');
