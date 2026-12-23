import fs from 'node:fs';
const s = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = fs.readFileSync(new URL('../assets/guild-halls-v209.js', import.meta.url), 'utf8');
const sql = fs.readFileSync(new URL('../database/etranom-guild-halls-v209.sql', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
assert(s.includes('guild-halls-v209'), 'build');
assert(s.includes('تالارهای خاکستر انجمن') && s.includes('showGuildHalls'), 'panel + menu');
assert(js.includes('سرباز پژواکی') && js.includes('دفاع خاکستر'), 'echo soldiers + defense');
assert(s.includes('gh.flame') && s.includes('gh.stone'), 'hall buffs in heroStats');
assert(sql.includes('etranom_guild_halls_v209'), 'table');
for (const fn of ['get', 'contribute', 'upgrade', 'train', 'defense'])
  assert(sql.includes(`etranom_guild_hall_${fn}_v209`), 'rpc ' + fn);
assert(sql.includes('auth.uid() <> p_leader'), 'leader-only upgrade/train');
assert(sql.includes('etranom_v203_adjust'), 'server-side contribution deduction');
assert(!/delete from/i.test(sql), 'no deletes');
console.log('guild-halls-v209 ok');
