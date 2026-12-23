import assert from 'node:assert';import fs from 'node:fs';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/audit-fixes-v784.js','utf8'),
 e=fs.readFileSync('assets/env-props-v235.js','utf8'),
 q=fs.readFileSync('database/etranom-house-market-v784.sql','utf8');
const a=s.indexOf("<script>\n'use strict'")+8,b=s.indexOf('</script><script defer');
new Function(s.slice(a,b));new Function(j);new Function(e);
// badge: meta, BUILD and static text all v784, inline meta reader at parse
assert(/content="2026-12-24-[^"]+-v\d+"/.test(s));
assert(/BUILD='2026-12-24-[^']+-v\d+'/.test(s));
assert(/FPS — • v\d+/.test(s));
assert(s.includes('badge from meta at parse time'));
assert(!s.includes('FPS — • v720'),'no stale static badge');
// FPS cloud light, phone kept
assert(s.includes('1200000?.45:.8'),'clarity start v792');
assert(s.includes('1200000?380000:650000'),'clarity budget v792');
assert(s.includes("1200000?.3:.5"),'clarity floor v792');
assert(e.includes('perfScale<.3?Math.ceil(base*.5)'),'env halved severe');
// house server state + market sweep client, fail soft
assert(s.includes('assets/audit-fixes-v784.js?v=784'));
assert(j.includes("rpc('etranom_house_state_v784')"));
assert(j.includes("rpc('etranom_market_expire_v784')"));
assert(j.includes('richCityV291Applied:false'));
// SQL: cautious migration proof, state read, sweep isolation, caps
assert(q.includes("houseBuild,type}') = '0'"),'only proven-empty plots');
assert(q.includes('not exists (select 1 from public.etranom_house_builds_v253'));
assert(q.includes('etranom_house_state_v784'));
assert(q.includes("status = 'expired'")&&q.includes('limit 50'));
assert(q.includes('exception when others'),'sweep isolation');
assert(q.includes('abs(p_coins_delta), 0) > 10000000'),'adjust coin cap');
assert(q.includes('abs(p_item_delta), 0) > 999'),'adjust item cap');
assert(q.includes('999999999'),'coin balance cap');
console.log('badge-fps-house-market-v784 ok');
