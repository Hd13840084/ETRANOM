import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-entry-stats-supabase-v176.sql', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-entry-class-supabase-v176'"), 'build v176');
// entry page exact v175 design: steps, name, 10 class cards, detail, one golden button
for (const k of ['id="createGate"','id="heroNameInput"','id="classGrid"','id="classDetail"','id="createHeroBtn"',
  '۱ حساب','۲ نام و کلاس','۳ ورود به شهر خاکستر','ساخت قهرمان و ورود به شهر خاکستر'])
  assert.ok(html.includes(k), 'entry page ' + k);
const seg = html.slice(html.indexOf('const STAT_KEYS'), html.indexOf('const NPC_FRAMES'));
const clamp=(v,a,b)=>v<a?a:v>b?b:v, fa=n=>n;
let S={lv:1,cls:'warrior',spec:'',heroStyle:0,atkBonus:0,defBonus:0};
const api=eval(seg+';({CLASS_ORDER,CLASS_INFO,CLASS_STATS,SPEC_STATS,classSpecs,classStats})');
assert.equal(api.CLASS_ORDER.length,10,'exactly 10 classes on entry page');
for (const id of api.CLASS_ORDER){
  const i=api.CLASS_INFO[id];
  for (const f of ['role','weapon','range','diff','good','bad'])
    assert.ok(i[f] && i[f].length>2, id+' explained '+f);
  assert.equal(api.classSpecs(id).length,4,id+' exactly 4 future specs');
  const e=api.classStats(id,'',1);
  assert.equal(Object.keys(e.stats).length,10,id+' 10 base stats');
}
// flow: new account -> creation, existing hero -> straight to city
assert.ok(html.includes('if(!heroExists)'),'new account sees creation page');
assert.ok(html.includes("renderCreate();$('createGate').classList.add('show')"),'creation shown before city');
assert.ok(html.includes('heroExists=true} /* v176 existing hero'),'existing Supabase hero not forced to recreate');
// Supabase wiring: server RPC first, direct existing-table fallback, stats snapshot in cloud save
assert.ok(html.includes("supabase.rpc('etranom_create_hero_v176'"),'hero RPC');
assert.ok(html.includes("from('player_profiles').upsert"),'profile fallback write');
assert.ok(html.includes('stats:heroStats()'),'10-stat snapshot saved to Supabase');
assert.ok(html.includes('player_class:S.cls'),'presence carries class');
// SQL migration mirrors engine: 10 classes, exact 40 specs, formulas, creature motor, hero RPC, RLS
for (const id of api.CLASS_ORDER) assert.ok(sql.includes(`('${id}',`),'sql class '+id);
for (const id of Object.keys(api.SPEC_STATS)) assert.ok(sql.includes(`('${id}',`),'sql spec '+id);
for (const k of ['etranom_classes','etranom_specs','etranom_derive_stats','etranom_class_stats',
  'etranom_creature_stats','etranom_create_hero_v176','enable row level security',
  "revoke all on function public.etranom_create_hero_v176(text,text) from public, anon",
  'duplicate hero name','hero_created_at'])
  assert.ok(sql.includes(k),'sql '+k);
console.log('entry-class-supabase-v176 ok: name+10 explained classes, existing hero skips, Supabase hero RPC + 10-stat motor SQL (10 classes, 40 specs)');
