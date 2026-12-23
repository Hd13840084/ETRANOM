import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),g=fs.readFileSync('assets/guild-halls-v209.js','utf8');
assert(/v33[7-9]|v34\d/.test(idx));
assert(g.includes('livingMonsterDef(r,5,8)'));assert(g.includes('موج خاکستر امروز'));assert(g.includes('guildRaidHtml()'));
assert(idx.includes('__guildRaidIdentity337'));
console.log('guild raid identity v337 ok');
