import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('battle-event-v345'));
assert(idx.includes('S.loot.named[mob.def.drop]=(S.loot.named[mob.def.drop]||0)+1'));
assert(idx.includes('وارد کوله شد'));
assert(idx.includes('غنیمت نام‌دار هیولا؛ با فروش مواد پاک نمی‌شود'));
assert(!idx.includes('?v=343'));
console.log('named loot v344 ok');
