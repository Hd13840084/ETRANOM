import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(idx,/Math\.max\(60,Math\.round\(maxHp\(\)\*\.3\)\)/);
assert.match(idx,/معجون هدر نمی‌رود/);
assert.match(idx,/Math\.max\(55,Math\.round\(maxHp\(\)\*\.2\)\)/);
assert.match(idx,/v415 no paid heal\/rest waste/);
assert.match(idx,/etranom-build/);
console.log('potion-heal-scale-v415 ok');
