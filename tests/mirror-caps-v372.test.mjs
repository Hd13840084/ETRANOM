import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),wear=fs.readFileSync('assets/ash-wear-v211.js','utf8'),sql=fs.readFileSync('database/etranom-mirror-caps-v372.sql','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));assert(idx.includes('__mirrorCaps372'));
assert(idx.includes('clamp(Math.round(c.bond||0),0,300)'));
assert(idx.includes('clamp(Math.round(c.lv||1),1,100)'));
assert(idx.includes('(c.lv||1)<100'));assert(wear.includes('clamp(Math.round(S.wear.temper||0),0,500)'));
for(const x of ['least(300','least(100','least(5999','least(3650','least(4','least(500','server_day','12600'])assert(sql.includes(x),x);
assert(!sql.includes('values (auth.uid(),p_day'));
console.log('mirror-caps-v372 ok');
