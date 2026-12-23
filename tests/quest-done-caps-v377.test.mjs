import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v3\d\d'/.test(idx));
for(const x of ['function restoreQuestState(o)','restoreQuestState(o);','restoreQuestState(city);',
"['active','ready','done'].includes(q.state)","Math.min(1000,Math.floor(+q.tier)||1)",
"reward:Math.round((60+S.lv*10)*(1+(tier-1)*.5))","for(const k of['guild','guard'])"])
assert(idx.includes(x),x);
assert(!idx.includes('S.quests=o.quests')&&!idx.includes('S.quests=city.quests'),'no raw quests');
assert(!idx.includes('S.done=o.done')&&!idx.includes('S.done=city.done'),'no raw done');
console.log('quest-done-caps-v377 ok');
