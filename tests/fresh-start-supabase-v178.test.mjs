import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-fresh-start-supabase-v178.sql', import.meta.url), 'utf8');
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
// SQL: authenticated-only, explicit allowlist, verifies core rows
for (const k of ['create or replace function public.etranom_fresh_start_v178()',
  'security definer', 'auth.uid()', 'to_regclass', 'information_schema.columns',
  "('game_saves',", "('player_profiles',", "('guild_members',", "('party_members',",
  "('market_listings',          'seller_id',   'and buyer_id is null')",
  'fresh start incomplete',
  'retained_shared', 'deleted_by_table',
  'revoke all on function public.etranom_fresh_start_v178() from public, anon',
  'grant execute on function public.etranom_fresh_start_v178() to authenticated'])
  assert.ok(sql.includes(k), 'sql ' + k);
// SAFE rewrite: no blanket scan of all public tables, no swallowed errors
assert.ok(!sql.includes("t.table_type = 'BASE TABLE'"), 'no all-tables scan');
assert.ok(!/exception\s+when\s+others/i.test(sql), 'no silently swallowed delete errors');
assert.ok(!sql.includes('for pass in'), 'no multi-pass blanket delete');
// dangerous shared columns are never blanket-deleted: they may appear only
// in pending-only invite/trade entries or in the retained-count section.
const deleteSection = sql.slice(sql.indexOf('Allowlist deletes'),
                                sql.indexOf('Verify: core rows'));
for (const col of ['opponent_id', 'to_user_id', 'leader_id', 'challenger_id',
                   'buyer_id', 'from_user_id'])
  assert.ok(!deleteSection.includes(`'${col}'`),
    'shared column not in delete allowlist: ' + col);
for (const line of deleteSection.split('\n'))
  if (line.includes("'receiver_id'") || line.includes("'sender_id'"))
    assert.ok(line.includes("status = ''pending''"),
      'sender/receiver delete must be pending-only: ' + line);
// guild/party leadership is transferred, shared rows retained, bans kept
for (const k of ['guild_leadership_transferred', 'party_leadership_transferred',
  'guild_retained_foreign_messages'])
  assert.ok(sql.includes(k), 'leadership ' + k);
for (const t of ['etranom_player_bans', 'etranom_admin_roles', 'etranom_admin_audit'])
  assert.ok(!deleteSection.includes(t), 'moderation rows never self-deleted: ' + t);
console.log('fresh-start-supabase-v178 ok');
