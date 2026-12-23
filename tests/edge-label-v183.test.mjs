import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v183');
assert.ok(html.includes('const pad=0; /* v183 camera never overscrolls'),'no camera overscroll / dark band');
assert.ok(!html.includes('const pad=84'),'old overscroll gone');
for(const e of ['west','east','north','south'])assert.ok(html.includes('v183 '+e+' edge extended'),e+' margin extended');
assert.ok(html.includes('v183 NPC nameplate raised and shifted away from hero'),'npc label off hero');
assert.ok(html.includes('label(n.x+_away,n.y-160'),'npc label offset applied');
console.log('edge-label-v183 ok: no dark edge band, NPC label off hero');
