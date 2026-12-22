import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-fresh-start-delete-supabase-v178'"), 'build v173 stats engine');
assert.ok(html.includes("const STAT_KEYS=['str','agi','int','spi','vit','end','acc','spd','res','luk']"), 'exactly 10 core stats');
for (const k of ['قدرت','چابکی','هوش','اراده','بنیه','استقامت','دقت','سرعت','مقاومت','شانس'])
  assert.ok(html.includes(k), 'stat fa ' + k);
const seg = html.slice(html.indexOf('const STAT_KEYS'), html.indexOf('const NPC_FRAMES'));
const clamp = (v,a,b)=>v<a?a:v>b?b:v, fa = n=>n;
let S = {lv:2, cls:'warrior', spec:'', heroStyle:0, atkBonus:0, defBonus:0};
const api = eval(seg + ';({STAT_KEYS,CLASS_STATS,SPEC_STATS,CREATURE_KINDS,REGION_MOB_PROFILE,classStats,heroStats,monsterStats,creatureStats,npcStats,statDamage,deriveStats})');
assert.equal(api.STAT_KEYS.length, 10, '10 stats');
assert.equal(Object.keys(api.CLASS_STATS).length, 10, '10 classes use engine');
assert.equal(Object.keys(api.SPEC_STATS).length, 40, 'exact 40 specs use engine');
assert.equal(api.REGION_MOB_PROFILE.length, 10, '10 region monster profiles');
for (const [id, sp] of Object.entries(api.SPEC_STATS)) {
  assert.ok(api.CLASS_STATS[sp[0]], 'spec class exists ' + id);
  const e = api.classStats(sp[0], id, 100);
  assert.equal(e.spec, id, 'spec applied ' + id);
  assert.equal(Object.keys(e.stats).length, 10, 'spec has 10 stats ' + id);
}
for (const c of Object.keys(api.CLASS_STATS)) {
  const a = api.classStats(c,'',1), b = api.classStats(c,'',100);
  assert.ok(b.derived.power > a.derived.power * 5, 'growth ' + c);
  assert.ok(b.derived.power > 1000 && b.derived.power < 1120, 'balanced lv100 power ' + c + ' ' + b.derived.power);
}
const hero = api.heroStats();
assert.equal(hero.stats.str, 18, 'hero warrior lv2 str from engine');
assert.ok(hero.derived.maxHp > 100 && hero.derived.crit > 0 && hero.derived.dodge > 0, 'hero derived');
const mob = api.monsterStats({region:1, zi:1, mi:0, lv:1});
const boss = api.monsterStats({region:10, zi:5, mi:2, lv:99});
assert.equal(mob.rankName, 'معمولی'); assert.equal(boss.rankName, 'مینی‌باس'); assert.equal(boss.lv, 101);
assert.ok(boss.derived.power > mob.derived.power * 8, 'monster scaling');
assert.ok(api.npcStats({id:'smith'}).derived.power > 0, 'NPC uses engine');
assert.ok(api.creatureStats('pet',1,'ranger').derived.speed > 0, 'creature/pet uses engine');
assert.ok(api.creatureStats('boss',100,'warrior').derived.power > api.creatureStats('normal',100,'warrior').derived.power, 'boss kind stronger');
for (const k of ['function statBlock','function deriveStats','function classStats','function heroStats','function monsterStats','function creatureStats','function npcStats','function statDamage','statsHtml(he)','atkBonus','defBonus'])
  assert.ok(html.includes(k), 'engine wiring ' + k);
assert.ok(!html.includes('S.atk+=2;S.def+=1'), 'old flat level atk/def removed');
console.log('stats-engine-v173 ok: 10 stats, 10 classes, exact 40 specs, monsters/NPCs/creatures on one motor');
