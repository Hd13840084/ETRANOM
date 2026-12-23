import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),
deep=fs.readFileSync('assets/deep-content-v220.js','utf8'),
sql=fs.readFileSync('database/etranom-deep-mirror-caps-v373.sql','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));
assert(deep.includes("supabase.rpc('etranom_deep_sync_v373'"));
assert(!deep.includes("from('etranom_deep_progress_v220')"),'no direct upsert');
for(const x of ['depth:1000000','keys:10000','clears:100000','hiddenDays:370',
'deepInt373(d.towerBest,20)','__deepMirrorCaps373'])assert(deep.includes(x),x);
for(const x of ['least(1000000','least(10000','least(20','etranom_v373_clears',
'etranom_v373_hidden','server_day - 370','for select to authenticated',
'grant execute on function public.etranom_deep_sync_v373'])
assert(sql.includes(x),x);
assert(!sql.includes('for all to authenticated'),'direct writes closed');
console.log('deep-mirror-caps-v373 ok');
