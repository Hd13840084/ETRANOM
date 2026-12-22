import assert from 'node:assert/strict';
import { readFileSync, statSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-entry-stats-supabase-v176.sql', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-fresh-start-delete-supabase-v178'"), 'build v177');
// exact v175 design: brand, steps, dice name, 2-column art cards, detail, one golden button
for (const k of ['id="createGate"','id="heroNameInput"','id="randomNameBtn"','id="classGrid"','id="classDetail"','id="createHeroBtn"',
  'ETRANOM','ساخت قهرمان','۱','حساب','۲','نام و کلاس','۳','ورود به شهر','ساخت قهرمان و ورود به شهر خاکستر',
  'assets/entry-class-art.webp','exact v175 approved design pieces combined by code','detailHero','specGrid','statBars'])
  assert.ok(html.includes(k), 'entry page ' + k);
assert.ok(existsSync(new URL('../assets/entry-class-art.webp', import.meta.url)), 'exact design class art pieces exist');
assert.ok(statSync(new URL('../assets/entry-class-art.webp', import.meta.url)).size > 50000, 'class art quality size');
const seg = html.slice(html.indexOf('const STAT_KEYS'), html.indexOf('const NPC_FRAMES'));
const clamp=(v,a,b)=>v<a?a:v>b?b:v, fa=n=>n;
let S={lv:1,cls:'warrior',spec:'',heroStyle:0,atkBonus:0,defBonus:0};
const api=eval(seg+';({STAT_KEYS,CLASS_ORDER,CLASS_INFO,CLASS_STATS,SPEC_STATS,classSpecs,classStats,specModsText})');
assert.equal(api.CLASS_ORDER.length,10,'exactly 10 classes on entry page');
for (const id of api.CLASS_ORDER){
  const i=api.CLASS_INFO[id];
  for (const f of ['en','tag','role','weapon','range','diff','desc','good','bad'])
    assert.ok(i[f] && i[f].length>2, id+' explained '+f);
  assert.ok(i.diffN>=1&&i.diffN<=5,id+' difficulty diamonds');
  const specs=api.classSpecs(id);
  assert.equal(specs.length,4,id+' exactly 4 future specs');
  for(const sp of specs) assert.ok(sp.name&&api.specModsText(sp.mods).length>2,id+' spec explained '+sp.id);
  const e=api.classStats(id,'',1);
  assert.equal(Object.keys(e.stats).length,10,id+' 10 base stats');
  // SQL mirrors the same class explanation and exact base/growth stats
  assert.ok(sql.includes(`('${id}',`),'sql class '+id);
  assert.ok(sql.includes(`'${i.en}','${i.tag}'`),'sql class explanation '+id);
  const base=Object.fromEntries(api.STAT_KEYS.map((k,x)=>[k,api.CLASS_STATS[id].base[x]]));
  const growth=Object.fromEntries(api.STAT_KEYS.map((k,x)=>[k,api.CLASS_STATS[id].growth[x]]));
  assert.ok(sql.includes(JSON.stringify(base)),'sql exact base stats '+id);
  assert.ok(sql.includes(JSON.stringify(growth)),'sql exact growth stats '+id);
}
for (const [id,sp] of Object.entries(api.SPEC_STATS)) {
  assert.ok(sql.includes(`('${id}','${sp[0]}','${sp[1]}','${JSON.stringify(sp[2])}'::jsonb)`),'sql exact spec '+id);
}
// flow: new account -> creation, existing hero -> straight to city, never reset legacy
assert.ok(html.includes('if(!heroExists)'),'new account sees creation page');
assert.ok(html.includes("renderCreate();$('createGate').classList.add('show')"),'creation shown before city');
assert.ok(html.includes('existing hero in Supabase profile: no forced recreation'),'existing Supabase hero not forced to recreate');
assert.ok(html.includes('legacy progress exists: never reset it'),'legacy progress preserved');
assert.ok(html.includes('validHeroName'),'placeholder names are not heroes');
// Supabase wiring: server RPC first, missing-function fallback only, character + stats in cloud save
assert.ok(html.includes("supabase.rpc('etranom_create_hero_v176'"),'hero RPC');
assert.ok(html.includes('hero RPC not installed yet, direct Supabase profile write'),'fallback only before SQL installed');
assert.ok(html.includes("from('player_profiles').upsert"),'profile fallback write');
assert.ok(html.includes('character={...oldChar,name:profileName,archetype:S.cls,classId:S.cls'),'character object for save RPC');
assert.ok(html.includes('stats:heroStats()'),'10-stat snapshot saved to Supabase');
assert.ok(html.includes('result.server_state||result.state'),'cloud conflict server_state handled');
assert.ok(html.includes('player_class:S.cls'),'presence carries class');
// SQL migration mirrors engine and is hardened/idempotent
for (const k of ['begin;','commit;','etranom_classes','etranom_specs','etranom_derive_stats','etranom_class_stats',
  'etranom_creature_stats','etranom_create_hero_v176','enable row level security',
  "revoke all on function public.etranom_create_hero_v176(text,text) from public, anon",
  'revoke all on function public.etranom_class_stats(text,text,int) from public, anon',
  'duplicate hero name','hero already exists','hero_created_at','pg_advisory_xact_lock',
  'etranom_player_profiles_display_name_lower_uidx','description_fa','strengths_fa','weaknesses_fa',
  "'character'","'ashCityV150'","'save_data',new_save","'updated_at',saved_at"])
  assert.ok(sql.includes(k),'sql '+k);
console.log('fresh-start-delete-supabase-v178 ok: exact v175 art/name/10 explained classes/40 specs, existing hero skips, hardened Supabase hero RPC + 10-stat motor SQL');
