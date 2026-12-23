import fs from 'node:fs';
const s = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = fs.readFileSync(new URL('../assets/ash-home-v210.js', import.meta.url), 'utf8');
const sql = fs.readFileSync(new URL('../database/etranom-ash-home-v210.sql', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
assert(s.includes('ash-home-v210') && s.includes('showAshHome'), 'build + menu');
assert(js.includes('خانه خاکستر') && js.includes('انبار روح') && js.includes('اخگر'), 'hearth identity');
assert(js.includes('gardenAshHome') && js.includes('restAshHome'), 'garden + rest');
assert(sql.includes('etranom_ash_homes_v210'), 'table');
for (const fn of ['get', 'upgrade', 'feed', 'move', 'garden', 'rest'])
  assert(sql.includes(`etranom_ash_home_${fn}_v210`), 'rpc ' + fn);
assert(sql.includes('etranom_v203_adjust'), 'server-side item moves');
assert(sql.includes('user_id = auth.uid()'), 'own home only');
assert(!/delete from/i.test(sql), 'no deletes');
console.log('ash-home-v210 ok');
