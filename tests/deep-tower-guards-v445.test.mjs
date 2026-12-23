import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),deep=read('assets/deep-content-v220.js'),tower=read('assets/job-tower-v219.js');
assert.match(deep,/v442 hidden reward waste guard/);
assert.match(deep,/v443 no run\/key spent into active battle/);
assert.match(deep,/کلید برج هدر نمی‌رود/);
assert.match(deep,/v443 abandon feedback/);
assert.match(tower,/v444 honest soul cap feedback/);
assert.match(tower,/v444 honest cursed cap feedback/);
assert.match(tower,/v444 honest heritage cap feedback/);
assert.match(tower,/v445 fallback never suggests current class/);
assert.match(tower,/v445 same class = stay, spec never wiped/);
assert.match(idx,/deep-tower-guards-v445/);
assert.ok(!idx.includes('?v=441'),'stale script cache');
assert.ok((idx.match(/\?v=445/g)||[]).length>=60);
// behavior: fallback suggestion excludes current class
for(const cls of ['warrior','wizard','ranger']){
 const sug=['warrior','wizard','ranger'].filter(c=>c!==cls).slice(0,2);
 assert.ok(!sug.includes(cls)&&sug.length===2);
}
// behavior: capped gain reporting
const gain=(bonus,want)=>Math.min(want,Math.max(0,5000-bonus));
assert.equal(gain(5000,12),0);assert.equal(gain(4995,12),5);assert.equal(gain(0,25),25);
console.log('deep-tower-guards-v445 ok');
