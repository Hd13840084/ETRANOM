import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),home=fs.readFileSync('assets/ash-home-v210.js','utf8'),sql=fs.readFileSync('database/etranom-ash-home-trophy-v359.sql','utf8');
assert(/v359|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(home.includes('mountAshHomeTrophy')&&home.includes('تالار غنیمت'));
assert(sql.includes('add column if not exists trophies'));
assert(sql.includes("coalesce(h.trophies, '{}'::jsonb) ? drop_name"));
assert(sql.includes('etranom_v203_adjust(auth.uid(), p_item, -1'));
assert(sql.includes("2 * (select count(*) from jsonb_object_keys"));
console.log('ash-home-trophy-v359 ok');
