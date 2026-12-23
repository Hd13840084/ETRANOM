import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('2026-12-23-companion-identity-v391'));
assert(idx.includes('mob:owned?owned.name:k.name'));
assert(idx.includes("p_name:(companionInfo()||{}).name||''"));
assert(idx.includes("به '+companionInfo().name+' خورانده شد"));
assert(idx.includes('ci?ci.name:'));
assert(idx.includes('window.__companionIdentity391={customEverywhere:true,syncSanitized:true}'));
console.log('companion-identity-v391 ok');
