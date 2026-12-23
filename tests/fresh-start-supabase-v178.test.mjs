import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-fresh-start-supabase-v178.sql', import.meta.url), 'utf8');
// fresh start asks twice, deletes from Supabase first, then local save
for (const k of ['function resetSave()', 'function resetSaveStep2()', 'async function doResetSave()', 'بله، ادامه بده', 'حذف کن و شروع تازه', 'etranom_fresh_start_v178',
  "supabase.from(table).delete().eq('user_id',currentUser.id)",
  "['game_saves','player_profiles']",
  'از پایگاه داده Supabase', 'برگشت ندارد',
  "localStorage.removeItem('etranom-ashcity-v118')"])
  assert.ok(html.includes(k), 'fresh start ' + k);
// autosave blocked during/after deletion so data never resurrects
assert.ok(html.includes('window.__etranomFreshStart=true'), 'fresh flag set');
assert.ok((html.match(/if\(window\.__etranomFreshStart/g) || []).length >= 3, 'save guards');
assert.ok(html.includes('window.__etranomFreshStart=false'), 'flag cleared on failure');
assert.ok(!html.includes("if(!confirm('شروع تازه؟"), 'no native confirm gate');
// failure is honest: nothing claimed deleted
assert.ok(html.includes('انجام نشد؛ چیزی پاک نشد'), 'honest failure message');

// SQL: authenticated-only security-definer function, core check, report shape
for (const k of ['create or replace function public.etranom_fresh_start_v178()',
  'security definer', 'auth.uid()', 'to_regclass', 'information_schema.columns',
  'fresh start incomplete: core rows remain',
  "'deleted_rows'", "'deleted_by_table'", "'retained_shared'",
  "'auth_account_retained', true",
  'revoke all on function public.etranom_fresh_start_v178() from public, anon',
  'grant execute on function public.etranom_fresh_start_v178() to authenticated'])
  assert.ok(sql.includes(k), 'sql ' + k);
// no swallowed errors: any failure rolls the whole fresh start back
assert.ok(!/exception\s+when\s+others/i.test(sql), 'no silently swallowed delete errors');

// constrained dynamic own-row delete: public BASE tables, uuid/text user_id,
// explicit denylist (moderation + shared battle/chat history retained)
for (const k of ["t.table_type = 'BASE TABLE'",
  "c.column_name = 'user_id'",
  "c.data_type in ('uuid', 'text', 'character varying')",
  "'etranom_admin_roles'", "'party_battle_actions'",
  "'party_battle_kill_ledger'", "'party_battle_reward_ledger'",
  "'party_chat'", "'etranom_chat'",
  "t.table_name not like '%admin%'",
  "t.table_name not like '%audit%'",
  "t.table_name not like '%moderation%'",
  // ban as a name token only, so bank tables are still deleted
  "t.table_name !~ '(^|_)(un)?ban(s|ned|list)?(_|$)'",
  'delete from public.%I where lower(user_id::text) = $1',
  'fresh start incomplete: %.user_id still has % row(s)'])
  assert.ok(sql.includes(k), 'dynamic user_id delete ' + k);
// dynamic delete and its verification use the same denylist predicate
assert.ok((sql.match(/party_battle_reward_ledger/g) || []).length >= 3,
  'denylist repeated in delete, verify and retained count');

// no blanket shared-column deletes: receiver/sender appear only in
// pending-only entries or in the retained-count section; opponent /
// to_user / leader / challenger / buyer / from_user are never delete keys
const deleteSection = sql.slice(sql.indexOf('-- 1) Pending-only'),
                                sql.indexOf('-- 8) Report retained'));
for (const col of ['opponent_id', 'to_user_id', 'challenger_id', 'from_user_id'])
  assert.ok(!deleteSection.includes(`'${col}'`),
    'shared column never a delete key: ' + col);
for (const line of deleteSection.split('\n'))
  if (/^\s+\('.*'(receiver|sender)/.test(line))
    assert.ok(deleteSection.includes("= ''pending''"),
      'sender/receiver deletes are pending-only');
assert.ok(!/delete from public\.\w+ where[^;]*(opponent|challenger|to_user|from_user)/i.test(sql),
  'no direct shared-column delete statement');

// pending-only invites/trades/requests; exact live columns:
// party_invites sender_id/receiver_id (inviter/invitee only a guarded
// variant), guild_invites inviter_id/invitee_id
for (const k of ["('guild_invites',       'inviter_id')",
  "('guild_invites',       'invitee_id')",
  "('party_invites',       'sender_id')",
  "('party_invites',       'receiver_id')",
  "('player_trade_offers', 'proposer')",
  "('player_trade_offers', 'receiver')",
  "('friend_requests',     'sender')",
  "('friend_requests',     'receiver')",
  "= ''pending''"])
  assert.ok(sql.includes(k), 'pending-only ' + k);
// sender/receiver party entries appear in BOTH delete and verify loops,
// and before the guarded inviter/invitee variant
assert.equal((sql.match(/\('party_invites',\s+'sender_id'\)/g) || []).length, 2,
  'party_invites sender_id in delete and verify');
assert.equal((sql.match(/\('party_invites',\s+'receiver_id'\)/g) || []).length, 2,
  'party_invites receiver_id in delete and verify');
assert.ok(sql.indexOf("('party_invites',       'sender_id')") <
          sql.indexOf("('party_invites',       'inviter_id')"),
  'live party columns precede variant');

// friendships, minimap presence and listing rules, exact live schema:
// etranom_auction_listings sold boolean, NO status -> sold = false only,
// sold = true retained/counted; etranom_market_listings NO status and
// NO sold -> seller-only; market_listings buyer_id null
for (const k of ['delete from public.friendships',
  'lower(user_low::text) = uid::text', 'lower(user_high::text) = uid::text',
  'delete from public.etranom_minimap_presence',
  'lower(player_id::text) = uid::text',
  'delete from public.market_listings',
  'lower(seller_id::text) = uid::text and buyer_id is null',
  'delete from public.etranom_auction_listings',
  'where lower(seller_id::text) = uid::text and sold = false',
  'etranom_auction_listings.seller_id.unsold',
  'etranom_auction_listings.seller_id.sold',
  'delete from public.etranom_market_listings',
  'etranom_market_listings.seller_id.listing',
  "''active'', ''open'', ''pending'', ''listed'', ''live'', ''ongoing''",
  'market_listings.seller_id.sold', '.seller_id.history'])
  assert.ok(sql.includes(k), 'covered ' + k);
// seller-only market delete is the live-shape branch (no sold/status):
// literal delete with no extra predicate, in delete and verification
assert.ok(/delete from public\.etranom_market_listings\s+where lower\(seller_id::text\) = uid::text;/.test(sql),
  'etranom_market_listings seller-only delete');
assert.ok(sql.includes('exists (select 1 from public.etranom_market_listings'),
  'etranom_market_listings seller-only verification');
assert.ok(sql.includes('exists (select 1 from public.etranom_auction_listings'),
  'auction sold=false verification');
// column-existence guards for both listing tables; auction with
// neither sold nor status deletes nothing by design
for (const k of ["table_name = 'etranom_market_listings'",
  "table_name = 'etranom_auction_listings'",
  "column_name = 'sold'", "column_name = 'status'",
  'unsold cannot be proven'])
  assert.ok(sql.includes(k), 'listing guard ' + k);

// leadership: both guild systems + parties transfer to earliest member;
// sole-member delete guarded by foreign messages; party sessions/state
// follow the heir unless terminal
for (const k of ["('guilds',", "('etranom_guilds',", "'etranom_guild_members'",
  "('parties',", "'party_members'", "'party_chat'",
  'joined_at asc nulls last', "set role = ''leader''",
  '_leadership_transferred', '_retained_foreign_messages', '_sole_member',
  // party_chat does not exist live: sole-party guard is existence-checked
  "if to_regclass('public.' || rec.msg_table) is not null then",
  'party_chat does not exist live',
  'update public.party_sessions set leader_id = $1',
  'update public.party_battle_state set leader_id = $1',
  "''finished'', ''completed'', ''ended'', ''cancelled''",
  "''canceled'', ''closed'', ''expired''"])
  assert.ok(sql.includes(k), 'leadership ' + k);

// moderation retained and counted, never deleted: bans/admin/audit appear
// only in the denylist / retained-count parts, not as delete targets
assert.ok(sql.includes("'retained_user_id.' || rec.table_name"),
  'denylisted own rows counted as retained');
assert.ok(sql.includes("('etranom_player_bans',   'player_id')"),
  'bans counted as retained');
for (const k of ["('etranom_player_bans',   'banned_by')",
  "('etranom_admin_audit_logs','admin_user_id')",
  "('etranom_admin_audit_logs','target_user_id')"])
  assert.ok(sql.includes(k), 'moderation retained ' + k);
assert.ok(!/delete from public\.(etranom_player_bans|etranom_admin_roles|etranom_admin_audit)/.test(sql),
  'moderation rows never self-deleted');
console.log('fresh-start-supabase-v178 ok');
