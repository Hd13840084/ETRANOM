import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(idx,/v412 death always wakes at Ash City/);
assert.doesNotMatch(idx,/kind==='zone'\)\{hero\.x=1024;hero\.y=1520\}/);
assert.match(idx,/livingCooldownUntil=Date\.now\(\)\+20000; \/\* v412/);
assert.match(idx,/Math\.min\(8,mob\.packMates\.length\)/);
assert.match(idx,/death-respawn-pack-cap-v413/);
console.log('death-respawn-pack-cap-v413 ok');
