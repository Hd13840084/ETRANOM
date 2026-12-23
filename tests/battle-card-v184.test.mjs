import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v184');
for(const t of ['حمله عادی','✨ مهارت‌ها','دفاع / جاخالی','آیتم: معجون','فرار','>VS<','گزارش پایان نبرد'])
  assert.ok(html.includes(t),'battle card: '+t);
assert.ok(html.includes("a==='def'"),'defend action');
assert.ok(html.includes('Math.round(eh.dmg/2)'),'defend halves damage');
assert.ok(html.includes('Math.round(xpNeed()*.03)'),'death penalty 3% xp');
assert.ok(html.includes('Math.floor(S.coins*.01)'),'death penalty 1% gold');
assert.ok(html.includes('بدون افت سطح'),'no level drop stated');
console.log('battle-card-v184 ok: card frame, defend, end report, death penalty');
