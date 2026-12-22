import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-fresh-start-supabase-v178.sql', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-fresh-start-delete-supabase-v178'"), 'build v178');
// fresh start asks twice, deletes from Supabase first, then local save
for (const k of ['async function resetSave()', 'etranom_fresh_start_v178',
  "supabase.from(table).delete().eq('user_id',currentUser.id)",
  "['game_saves','player_profiles']",
  'از پایگاه داده Supabase', 'این حذف برگشت ندارد',
  "localStorage.removeItem('etranom-ashcity-v118')"])
  assert.ok(html.includes(k), 'fresh start ' + k);
// autosave blocked during/after deletion so data never resurrects
assert.ok(html.includes('window.__etranomFreshStart=true'), 'fresh flag set');
assert.ok((html.match(/if\(window\.__etranomFreshStart/g) || []).length >= 3, 'save guards');
assert.ok(html.includes('window.__etranomFreshStart=false'), 'flag cleared on failure');
// failure is honest: nothing claimed deleted
assert.ok(html.includes('انجام نشد؛ چیزی پاک نشد'), 'honest failure message');
// SQL: authenticated-only, deletes owned rows everywhere, verifies core rows
for (const k of ['create or replace function public.etranom_fresh_start_v178()',
  'security definer', 'auth.uid()', 'information_schema.columns',
  "'user_id','player_id','owner_id','seller_id'",
  'fresh start incomplete',
  'revoke all on function public.etranom_fresh_start_v178() from public, anon',
  'grant execute on function public.etranom_fresh_start_v178() to authenticated'])
  assert.ok(sql.includes(k), 'sql ' + k);
console.log('fresh-start-supabase-v178 ok');
