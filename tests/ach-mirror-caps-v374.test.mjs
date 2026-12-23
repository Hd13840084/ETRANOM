import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),
ach=fs.readFileSync('assets/ach-prof-v221.js','utf8'),
sql=fs.readFileSync('database/etranom-ach-mirror-caps-v374.sql','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));
assert(ach.includes("supabase.rpc('etranom_ach_prof_sync_v374'"));
assert(!ach.includes("from('etranom_ach_prof_v221')"),'no direct upsert');
for(const x of ['counter:1000000','profLv:100','profXp:9999',
'achievementState374','__achMirrorCaps374'])assert(ach.includes(x),x);
for(const x of ['1000000','4102444800000',"'named30'","'scribe'",
'etranom_v374_counters','etranom_v374_professions',
'for select to authenticated',
'grant execute on function public.etranom_ach_prof_sync_v374'])
assert(sql.includes(x),x);
assert(!sql.includes('for all to authenticated'),'direct writes closed');
console.log('ach-mirror-caps-v374 ok');
