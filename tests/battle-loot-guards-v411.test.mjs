import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(idx,/همین حالا در نبرد هستی/);
assert.match(idx,/Math\.min\(8,mob\.packMates\.length\)/);
assert.match(idx,/\['atk','def','pot','flee','skill0','skill1','skill2'\]\.includes\(a\)/);
assert.match(idx,/S\.loot\[key\]=Math\.min\(999999/);
assert.match(idx,/S\.loot\.shard=Math\.min\(999999/);
console.log('battle-loot-guards-v411 ok');
