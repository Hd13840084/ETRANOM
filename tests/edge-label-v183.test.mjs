import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"),'build v183');
assert.ok(html.includes('const pad=0;'),'no camera overscroll / dark band');
assert.ok(!html.includes('const pad=84'),'old overscroll gone');
assert.ok(html.includes('label(n.x+_away,n.y-160'),'npc label offset applied');
console.log('edge-label-v183 ok: no dark edge band, NPC label off hero');
