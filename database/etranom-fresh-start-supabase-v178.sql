-- ETRANOM v178 (SAFE rewrite): fresh start deletes the signed-in player's
-- OWN data from the Supabase database. The auth account itself stays, so the
-- player signs in with the same email and creates a brand-new hero.
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent (create or replace).
-- Until then the game client falls back to deleting game_saves +
-- player_profiles directly.
--
-- Safety contract (revised 2026-12-23 against live schema evidence:
-- 154 public tables carry owner-like columns, 132 of them only user_id;
-- almost all etranom_* user_id tables are per-player progress/state):
--  * Own rows: constrained dynamic delete of user_id = auth.uid() from
--    public BASE tables whose user_id column is uuid/text, EXCEPT a
--    denylist: etranom_admin_roles, any table matching %admin% / %audit% /
--    %moderation% or a ban token (ban/bans/banned as a name segment, so
--    bank tables are NOT retained), party_battle_actions,
--    party_battle_kill_ledger, party_battle_reward_ledger, party_chat
--    (does not exist live; the denylist entry is harmless) and
--    etranom_chat (user_id/display_name/channel/body, no party_id).
--    Moderation rows and shared battle/chat history are
--    never self-deleted.
--  * NO blanket delete on shared columns (receiver / opponent / to_user /
--    leader / challenger / buyer / from_user). Shared-column rows are
--    touched only where ownership is unambiguous and history is kept:
--    PENDING guild invites (inviter_id/invitee_id), party invites
--    (sender_id/receiver_id live; inviter/invitee variant guarded),
--    trade offers and friend requests; friendships (user_low/user_high);
--    unsold own listings per exact live schema: market_listings with
--    buyer_id null; etranom_auction_listings with sold = false
--    (sold = true history retained and counted; that table has NO
--    status column live); etranom_market_listings seller-only (live
--    table has NO status and NO sold column -- every row is a listing).
--    Variant fallback, guarded by column existence: if sold is absent
--    but status exists, only active/open/pending/listed/live/ongoing
--    rows delete and unlisted statuses are history; if an auction
--    table has neither sold nor status, nothing deletes (unsold cannot
--    be proven) and its rows are counted retained. The market table
--    with neither column is the live shape, so seller-only is exact;
--    etranom_minimap_presence (player_id = uid as text).
--  * Guilds (guilds + etranom_guilds) and parties are never deleted while
--    other players belong: leadership transfers to the earliest-joined
--    other member (member role updated when a role column exists), and for
--    a transferred party the leader_id of non-terminal party_sessions /
--    party_battle_state moves to the heir too. A sole-member guild/party
--    is deleted only when no other player's messages would cascade-delete
--    with it; otherwise it is retained and reported in retained_shared.
--  * Messages, market transactions, completed trades/transfers, PvP
--    challenges/matches, bans and party battle ledgers stay intact.
--  * No error is swallowed: any failed delete raises and rolls back the
--    whole function. Afterwards the function verifies the core rows and
--    every dynamic user_id remainder (except the denylist) are gone, and
--    returns deleted_rows, deleted_by_table and retained_shared counts.
--    Rows removed only by FK cascade (e.g. membership of a deleted
--    sole-member guild) are not counted separately.
--  * Optional tables/columns are skipped only when they do not exist
--    (to_regclass / information_schema checks).

create or replace function public.etranom_fresh_start_v178()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  rec record;
  n bigint;
  deleted_total bigint := 0;
  per_table jsonb := '{}'::jsonb;
  retained jsonb := '{}'::jsonb;
  heir uuid;
  gid uuid;
  msg_count bigint;
  has_col boolean;
  has_seller boolean;
  has_sold boolean;
  has_status boolean;
  listing_key text;
  order_clause text;
  status_pred text;
  leader_type text;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;

  -- Core tables must exist; without them "fresh start" cannot be honest.
  if to_regclass('public.game_saves') is null
     or to_regclass('public.player_profiles') is null then
    raise exception 'fresh start unavailable: core tables missing';
  end if;

  ------------------------------------------------------------------
  -- 1) Pending-only invites / trade offers / friend requests.
  --    Accepted/declined/expired history rows are kept for the other
  --    player. Column-name variants are guarded by existence checks.
  ------------------------------------------------------------------
  for rec in
    select * from (values
      ('guild_invites',       'inviter_id'),
      ('guild_invites',       'invitee_id'),
      ('party_invites',       'sender_id'),
      ('party_invites',       'receiver_id'),
      ('party_invites',       'inviter_id'),
      ('party_invites',       'invitee_id'),
      ('player_trade_offers', 'proposer_id'),
      ('player_trade_offers', 'proposer'),
      ('player_trade_offers', 'receiver_id'),
      ('player_trade_offers', 'receiver'),
      ('friend_requests',     'sender_id'),
      ('friend_requests',     'sender'),
      ('friend_requests',     'receiver_id'),
      ('friend_requests',     'receiver')
    ) as v(table_name, column_name)
  loop
    if to_regclass('public.' || rec.table_name) is null then continue; end if;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = rec.table_name
                      and column_name in (rec.column_name, 'status')
                    group by table_name having count(*) = 2) into has_col;
    if not has_col then continue; end if;
    execute format(
      'delete from public.%I where lower(%I::text) = $1 '
      'and lower(coalesce(status::text, '''')) = ''pending''',
      rec.table_name, rec.column_name) using uid::text;
    get diagnostics n = row_count;
    if n > 0 then
      deleted_total := deleted_total + n;
      per_table := per_table || jsonb_build_object(
        rec.table_name || '.' || rec.column_name || '.pending',
        coalesce((per_table->>(rec.table_name || '.' || rec.column_name || '.pending'))::bigint, 0) + n);
    end if;
  end loop;

  ------------------------------------------------------------------
  -- 2) Friendships: the row is the player's own relationship record.
  ------------------------------------------------------------------
  if to_regclass('public.friendships') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public' and table_name = 'friendships'
                      and column_name in ('user_low', 'user_high')
                    group by table_name having count(*) = 2) into has_col;
    if has_col then
      delete from public.friendships
       where lower(user_low::text) = uid::text
          or lower(user_high::text) = uid::text;
      get diagnostics n = row_count;
      if n > 0 then
        deleted_total := deleted_total + n;
        per_table := per_table || jsonb_build_object('friendships', n);
      end if;
    end if;
  end if;

  ------------------------------------------------------------------
  -- 3) Own unsold listings only; sold/completed history is retained.
  ------------------------------------------------------------------
  if to_regclass('public.market_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public' and table_name = 'market_listings'
                      and column_name in ('seller_id', 'buyer_id')
                    group by table_name having count(*) = 2) into has_col;
    if has_col then
      delete from public.market_listings
       where lower(seller_id::text) = uid::text and buyer_id is null;
      get diagnostics n = row_count;
      if n > 0 then
        deleted_total := deleted_total + n;
        per_table := per_table || jsonb_build_object('market_listings.seller_id.unsold', n);
      end if;
      select count(*) into n from public.market_listings
       where lower(seller_id::text) = uid::text and buyer_id is not null;
      if n > 0 then
        retained := retained || jsonb_build_object('market_listings.seller_id.sold', n);
      end if;
    end if;
  end if;

  -- etranom_market_listings, exact live schema: id, seller_id,
  -- item_name, price, fee, created_at -- NO status, NO sold. Every
  -- row is a listing, so own rows delete seller-only. Variant guard:
  -- if a sold/status column ever exists, only unsold/active delete.
  if to_regclass('public.etranom_market_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'seller_id') into has_seller;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'sold') into has_sold;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'status') into has_status;
    if has_seller then
      if has_sold then
        execute 'delete from public.etranom_market_listings '
                'where lower(seller_id::text) = $1 and sold = false'
          using uid::text;
        get diagnostics n = row_count;
        listing_key := 'etranom_market_listings.seller_id.unsold';
      elsif has_status then
        execute 'delete from public.etranom_market_listings '
                'where lower(seller_id::text) = $1 '
                'and lower(coalesce(status::text, '''')) in '
                '(''active'', ''open'', ''pending'', ''listed'', ''live'', ''ongoing'')'
          using uid::text;
        get diagnostics n = row_count;
        listing_key := 'etranom_market_listings.seller_id.active';
      else
        delete from public.etranom_market_listings
         where lower(seller_id::text) = uid::text;
        get diagnostics n = row_count;
        listing_key := 'etranom_market_listings.seller_id.listing';
      end if;
      if n > 0 then
        deleted_total := deleted_total + n;
        per_table := per_table || jsonb_build_object(listing_key, n);
      end if;
      select count(*) into n from public.etranom_market_listings
       where lower(seller_id::text) = uid::text;
      if n > 0 then
        retained := retained || jsonb_build_object(
          'etranom_market_listings.seller_id.history', n);
      end if;
    end if;
  end if;

  -- etranom_auction_listings, exact live schema: id, seller_id,
  -- item_name, price, fee, sold, created_at -- NO status. Delete own
  -- unsold rows only (sold = false); sold = true history is retained
  -- and counted. Variant fallback: no sold but status -> active-only;
  -- neither column -> delete nothing (unsold cannot be proven).
  if to_regclass('public.etranom_auction_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'seller_id') into has_seller;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'sold') into has_sold;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'status') into has_status;
    if has_seller then
      listing_key := null;
      if has_sold then
        delete from public.etranom_auction_listings
         where lower(seller_id::text) = uid::text and sold = false;
        get diagnostics n = row_count;
        listing_key := 'etranom_auction_listings.seller_id.unsold';
      elsif has_status then
        execute 'delete from public.etranom_auction_listings '
                'where lower(seller_id::text) = $1 '
                'and lower(coalesce(status::text, '''')) in '
                '(''active'', ''open'', ''pending'', ''listed'', ''live'', ''ongoing'')'
          using uid::text;
        get diagnostics n = row_count;
        listing_key := 'etranom_auction_listings.seller_id.active';
      end if;
      if listing_key is not null then
        if n > 0 then
          deleted_total := deleted_total + n;
          per_table := per_table || jsonb_build_object(listing_key, n);
        end if;
      end if;
      if has_sold then
        select count(*) into n from public.etranom_auction_listings
         where lower(seller_id::text) = uid::text and sold = true;
        if n > 0 then
          retained := retained || jsonb_build_object(
            'etranom_auction_listings.seller_id.sold', n);
        end if;
        select count(*) into n from public.etranom_auction_listings
         where lower(seller_id::text) = uid::text and sold is null;
        if n > 0 then
          retained := retained || jsonb_build_object(
            'etranom_auction_listings.seller_id.sold_unknown', n);
        end if;
      else
        select count(*) into n from public.etranom_auction_listings
         where lower(seller_id::text) = uid::text;
        if n > 0 then
          retained := retained || jsonb_build_object(
            'etranom_auction_listings.seller_id.history', n);
        end if;
      end if;
    end if;
  end if;

  ------------------------------------------------------------------
  -- 4) Own minimap presence (player_id is text).
  ------------------------------------------------------------------
  if to_regclass('public.etranom_minimap_presence') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_minimap_presence'
                      and column_name = 'player_id') into has_col;
    if has_col then
      delete from public.etranom_minimap_presence
       where lower(player_id::text) = uid::text;
      get diagnostics n = row_count;
      if n > 0 then
        deleted_total := deleted_total + n;
        per_table := per_table || jsonb_build_object('etranom_minimap_presence.player_id', n);
      end if;
    end if;
  end if;

  ------------------------------------------------------------------
  -- 5) Guild (both systems) and party leadership: transfer to the
  --    earliest-joined other member, or delete a sole-member
  --    guild/party only when no other player's messages cascade.
  --    Runs before the dynamic user_id delete removes memberships.
  ------------------------------------------------------------------
  for rec in
    select * from (values
      ('guilds',         'guild_members',         'guild_id',
       'guild_messages',         'guild_id', 'sender_id', 'guild'),
      ('etranom_guilds', 'etranom_guild_members', 'guild_id',
       'etranom_guild_messages', 'guild_id', 'sender_id', 'etranom_guild'),
      ('parties',        'party_members',         'party_id',
       'party_chat',             'party_id', 'user_id',   'party')
    ) as v(parent_table, member_table, parent_col,
           msg_table, msg_parent_col, msg_sender_col, label)
  loop
    if to_regclass('public.' || rec.parent_table) is null
       or to_regclass('public.' || rec.member_table) is null then
      continue;
    end if;
    select data_type into leader_type from information_schema.columns
     where table_schema = 'public' and table_name = rec.parent_table
       and column_name = 'leader_id';
    if leader_type is null then continue; end if;

    for gid in execute format(
        'select id from public.%I where lower(leader_id::text) = $1',
        rec.parent_table) using uid::text
    loop
      select exists (select 1 from information_schema.columns
                      where table_schema = 'public'
                        and table_name = rec.member_table
                        and column_name = 'joined_at') into has_col;
      order_clause := case when has_col
        then 'joined_at asc nulls last, user_id asc' else 'user_id asc' end;
      heir := null;
      execute format(
        'select user_id::uuid from public.%I '
        'where %I = $1 and lower(user_id::text) <> $2 order by %s limit 1',
        rec.member_table, rec.parent_col, order_clause)
        into heir using gid, uid::text;

      if heir is not null then
        if leader_type = 'uuid' then
          execute format('update public.%I set leader_id = $1 where id = $2',
                         rec.parent_table) using heir, gid;
        else
          execute format('update public.%I set leader_id = $1 where id = $2',
                         rec.parent_table) using heir::text, gid;
        end if;
        select exists (select 1 from information_schema.columns
                        where table_schema = 'public'
                          and table_name = rec.member_table
                          and column_name = 'role') into has_col;
        if has_col then
          execute format(
            'update public.%I set role = ''leader'' '
            'where %I = $1 and lower(user_id::text) = $2',
            rec.member_table, rec.parent_col) using gid, heir::text;
        end if;
        retained := retained || jsonb_build_object(
          rec.label || '_leadership_transferred',
          coalesce((retained->>(rec.label || '_leadership_transferred'))::bigint, 0) + 1);

        -- Transferred party: non-terminal sessions/battle state follow.
        if rec.label = 'party' then
          status_pred := '';
          if to_regclass('public.party_battle_state') is not null then
            select exists (select 1 from information_schema.columns
                            where table_schema = 'public'
                              and table_name = 'party_battle_state'
                              and column_name = 'leader_id') into has_col;
            if has_col then
              select exists (select 1 from information_schema.columns
                              where table_schema = 'public'
                                and table_name = 'party_battle_state'
                                and column_name = 'status') into has_col;
              status_pred := case when has_col then
                ' and lower(coalesce(status::text, '''')) not in '
                '(''finished'', ''completed'', ''ended'', ''cancelled'', '
                '''canceled'', ''closed'', ''expired'')' else '' end;
              select exists (select 1 from information_schema.columns
                              where table_schema = 'public'
                                and table_name = 'party_battle_state'
                                and column_name = 'party_id') into has_col;
              if has_col then
                execute 'update public.party_battle_state set leader_id = $1 '
                        'where party_id = $2 and lower(leader_id::text) = $3'
                        || status_pred using heir, gid, uid::text;
                get diagnostics n = row_count;
                if n > 0 then
                  retained := retained || jsonb_build_object(
                    'party_battle_state_leadership_transferred',
                    coalesce((retained->>'party_battle_state_leadership_transferred')::bigint, 0) + n);
                end if;
              else
                select exists (select 1 from information_schema.columns
                                where table_schema = 'public'
                                  and table_name = 'party_battle_state'
                                  and column_name = 'session_id') into has_col;
                if has_col and to_regclass('public.party_sessions') is not null then
                  execute 'update public.party_battle_state set leader_id = $1 '
                          'where lower(leader_id::text) = $3 '
                          'and session_id in (select id from public.party_sessions '
                          'where party_id = $2)' || status_pred
                    using heir, gid, uid::text;
                  get diagnostics n = row_count;
                  if n > 0 then
                    retained := retained || jsonb_build_object(
                      'party_battle_state_leadership_transferred',
                      coalesce((retained->>'party_battle_state_leadership_transferred')::bigint, 0) + n);
                  end if;
                end if;
              end if;
            end if;
          end if;

          if to_regclass('public.party_sessions') is not null then
            select exists (select 1 from information_schema.columns
                            where table_schema = 'public'
                              and table_name = 'party_sessions'
                              and column_name in ('leader_id', 'party_id')
                            group by table_name having count(*) = 2) into has_col;
            if has_col then
              select exists (select 1 from information_schema.columns
                              where table_schema = 'public'
                                and table_name = 'party_sessions'
                                and column_name = 'status') into has_col;
              status_pred := case when has_col then
                ' and lower(coalesce(status::text, '''')) not in '
                '(''finished'', ''completed'', ''ended'', ''cancelled'', '
                '''canceled'', ''closed'', ''expired'')' else '' end;
              execute 'update public.party_sessions set leader_id = $1 '
                      'where party_id = $2 and lower(leader_id::text) = $3'
                      || status_pred using heir, gid, uid::text;
              get diagnostics n = row_count;
              if n > 0 then
                retained := retained || jsonb_build_object(
                  'party_sessions_leadership_transferred',
                  coalesce((retained->>'party_sessions_leadership_transferred')::bigint, 0) + n);
              end if;
            end if;
          end if;
        end if;

      else
        -- Sole member: delete only if no foreign messages cascade.
        -- party_chat does not exist live; the to_regclass guard below
        -- makes its absence safe (msg_count stays 0). etranom_chat is
        -- retained via the denylist and has no party_id to cascade.
        msg_count := 0;
        if to_regclass('public.' || rec.msg_table) is not null then
          select exists (select 1 from information_schema.columns
                          where table_schema = 'public'
                            and table_name = rec.msg_table
                            and column_name = rec.msg_parent_col) into has_col;
          if has_col then
            select exists (select 1 from information_schema.columns
                            where table_schema = 'public'
                              and table_name = rec.msg_table
                              and column_name = rec.msg_sender_col) into has_col;
            if has_col then
              execute format(
                'select count(*) from public.%I '
                'where %I = $1 and lower(%I::text) <> $2',
                rec.msg_table, rec.msg_parent_col, rec.msg_sender_col)
                into msg_count using gid, uid::text;
            else
              execute format('select count(*) from public.%I where %I = $1',
                             rec.msg_table, rec.msg_parent_col)
                into msg_count using gid;
            end if;
          end if;
        end if;
        if msg_count = 0 then
          execute format('delete from public.%I where id = $1', rec.parent_table)
            using gid;
          get diagnostics n = row_count;
          deleted_total := deleted_total + n;
          per_table := per_table || jsonb_build_object(
            rec.label || '_sole_member',
            coalesce((per_table->>(rec.label || '_sole_member'))::bigint, 0) + n);
        else
          retained := retained || jsonb_build_object(
            rec.label || '_retained_foreign_messages',
            coalesce((retained->>(rec.label || '_retained_foreign_messages'))::bigint, 0) + 1);
        end if;
      end if;
    end loop;
  end loop;

  ------------------------------------------------------------------
  -- 6) Dynamic own-row delete: user_id = uid on public BASE tables
  --    (uuid/text user_id), except the denylist. This covers the
  --    ~120 per-player etranom_* tables an explicit list would miss,
  --    plus core game_saves/player_profiles and own memberships.
  --    No exception handler: a failed delete aborts the fresh start.
  ------------------------------------------------------------------
  for rec in
    select t.table_name
      from information_schema.tables t
      join information_schema.columns c
        on c.table_schema = t.table_schema
       and c.table_name = t.table_name
       and c.column_name = 'user_id'
     where t.table_schema = 'public'
       and t.table_type = 'BASE TABLE'
       and c.data_type in ('uuid', 'text', 'character varying')
       and t.table_name not in (
             'etranom_admin_roles',
             'party_battle_actions',
             'party_battle_kill_ledger',
             'party_battle_reward_ledger',
             'party_chat',
             'etranom_chat')
       and t.table_name not like '%admin%'
       and t.table_name not like '%audit%'
       and t.table_name not like '%moderation%'
       and t.table_name !~ '(^|_)(un)?ban(s|ned|list)?(_|$)'
     order by t.table_name
  loop
    execute format('delete from public.%I where lower(user_id::text) = $1',
                   rec.table_name) using uid::text;
    get diagnostics n = row_count;
    if n > 0 then
      deleted_total := deleted_total + n;
      per_table := per_table || jsonb_build_object(rec.table_name, n);
    end if;
  end loop;

  ------------------------------------------------------------------
  -- 7) Verify: core rows gone and dynamic user_id remainder (except
  --    denylist) is zero; pending/friendship/listing/minimap own
  --    rows targeted above are gone too.
  ------------------------------------------------------------------
  if exists (select 1 from public.game_saves where lower(user_id::text) = uid::text)
     or exists (select 1 from public.player_profiles where lower(user_id::text) = uid::text) then
    raise exception 'fresh start incomplete: core rows remain';
  end if;

  for rec in
    select t.table_name
      from information_schema.tables t
      join information_schema.columns c
        on c.table_schema = t.table_schema
       and c.table_name = t.table_name
       and c.column_name = 'user_id'
     where t.table_schema = 'public'
       and t.table_type = 'BASE TABLE'
       and c.data_type in ('uuid', 'text', 'character varying')
       and t.table_name not in (
             'etranom_admin_roles',
             'party_battle_actions',
             'party_battle_kill_ledger',
             'party_battle_reward_ledger',
             'party_chat',
             'etranom_chat')
       and t.table_name not like '%admin%'
       and t.table_name not like '%audit%'
       and t.table_name not like '%moderation%'
       and t.table_name !~ '(^|_)(un)?ban(s|ned|list)?(_|$)'
     order by t.table_name
  loop
    execute format('select count(*) from public.%I where lower(user_id::text) = $1',
                   rec.table_name) into n using uid::text;
    if n > 0 then
      raise exception 'fresh start incomplete: %.user_id still has % row(s)',
        rec.table_name, n;
    end if;
  end loop;

  if to_regclass('public.friendships') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public' and table_name = 'friendships'
                      and column_name in ('user_low', 'user_high')
                    group by table_name having count(*) = 2) into has_col;
    if has_col and exists (select 1 from public.friendships
                            where lower(user_low::text) = uid::text
                               or lower(user_high::text) = uid::text) then
      raise exception 'fresh start incomplete: friendships remain';
    end if;
  end if;

  if to_regclass('public.etranom_minimap_presence') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_minimap_presence'
                      and column_name = 'player_id') into has_col;
    if has_col and exists (select 1 from public.etranom_minimap_presence
                            where lower(player_id::text) = uid::text) then
      raise exception 'fresh start incomplete: minimap presence remains';
    end if;
  end if;

  for rec in
    select * from (values
      ('guild_invites',       'inviter_id'),
      ('guild_invites',       'invitee_id'),
      ('party_invites',       'sender_id'),
      ('party_invites',       'receiver_id'),
      ('party_invites',       'inviter_id'),
      ('party_invites',       'invitee_id'),
      ('player_trade_offers', 'proposer_id'),
      ('player_trade_offers', 'proposer'),
      ('player_trade_offers', 'receiver_id'),
      ('player_trade_offers', 'receiver'),
      ('friend_requests',     'sender_id'),
      ('friend_requests',     'sender'),
      ('friend_requests',     'receiver_id'),
      ('friend_requests',     'receiver')
    ) as v(table_name, column_name)
  loop
    if to_regclass('public.' || rec.table_name) is null then continue; end if;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = rec.table_name
                      and column_name in (rec.column_name, 'status')
                    group by table_name having count(*) = 2) into has_col;
    if not has_col then continue; end if;
    execute format(
      'select count(*) from public.%I where lower(%I::text) = $1 '
      'and lower(coalesce(status::text, '''')) = ''pending''',
      rec.table_name, rec.column_name) into n using uid::text;
    if n > 0 then
      raise exception 'fresh start incomplete: %.% pending still has % row(s)',
        rec.table_name, rec.column_name, n;
    end if;
  end loop;

  if to_regclass('public.market_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public' and table_name = 'market_listings'
                      and column_name in ('seller_id', 'buyer_id')
                    group by table_name having count(*) = 2) into has_col;
    if has_col and exists (select 1 from public.market_listings
                            where lower(seller_id::text) = uid::text
                              and buyer_id is null) then
      raise exception 'fresh start incomplete: unsold market listings remain';
    end if;
  end if;

  -- Verification mirrors the delete predicates exactly.
  if to_regclass('public.etranom_market_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'seller_id') into has_seller;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'sold') into has_sold;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_market_listings'
                      and column_name = 'status') into has_status;
    if has_seller and has_sold then
      execute 'select count(*) from public.etranom_market_listings '
              'where lower(seller_id::text) = $1 and sold = false'
        into n using uid::text;
      if n > 0 then
        raise exception 'fresh start incomplete: etranom_market_listings unsold listings remain';
      end if;
    elsif has_seller and has_status then
      execute 'select count(*) from public.etranom_market_listings '
              'where lower(seller_id::text) = $1 '
              'and lower(coalesce(status::text, '''')) in '
              '(''active'', ''open'', ''pending'', ''listed'', ''live'', ''ongoing'')'
        into n using uid::text;
      if n > 0 then
        raise exception 'fresh start incomplete: etranom_market_listings active listings remain';
      end if;
    elsif has_seller then
      -- Live shape (no status, no sold): no own listing may remain.
      if exists (select 1 from public.etranom_market_listings
                  where lower(seller_id::text) = uid::text) then
        raise exception 'fresh start incomplete: etranom_market_listings seller listings remain';
      end if;
    end if;
  end if;

  if to_regclass('public.etranom_auction_listings') is not null then
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'seller_id') into has_seller;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'sold') into has_sold;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = 'etranom_auction_listings'
                      and column_name = 'status') into has_status;
    if has_seller and has_sold then
      -- Live shape (sold boolean, no status): unsold must be gone,
      -- sold = true history may remain.
      if exists (select 1 from public.etranom_auction_listings
                  where lower(seller_id::text) = uid::text
                    and sold = false) then
        raise exception 'fresh start incomplete: etranom_auction_listings unsold listings remain';
      end if;
    elsif has_seller and has_status then
      execute 'select count(*) from public.etranom_auction_listings '
              'where lower(seller_id::text) = $1 '
              'and lower(coalesce(status::text, '''')) in '
              '(''active'', ''open'', ''pending'', ''listed'', ''live'', ''ongoing'')'
        into n using uid::text;
      if n > 0 then
        raise exception 'fresh start incomplete: etranom_auction_listings active listings remain';
      end if;
    end if;
    -- Neither sold nor status: nothing was deleted by design, so
    -- there is no remainder to verify; rows were counted retained.
  end if;

  ------------------------------------------------------------------
  -- 8) Report retained shared/history/moderation rows (counted,
  --    never deleted): denylisted user_id tables, messages, market
  --    transactions, transfers, PvP history and bans.
  ------------------------------------------------------------------
  for rec in
    select t.table_name
      from information_schema.tables t
      join information_schema.columns c
        on c.table_schema = t.table_schema
       and c.table_name = t.table_name
       and c.column_name = 'user_id'
     where t.table_schema = 'public'
       and t.table_type = 'BASE TABLE'
       and c.data_type in ('uuid', 'text', 'character varying')
       and (t.table_name in (
              'etranom_admin_roles',
              'party_battle_actions',
              'party_battle_kill_ledger',
              'party_battle_reward_ledger',
              'party_chat',
              'etranom_chat')
            or t.table_name like '%admin%'
            or t.table_name like '%audit%'
            or t.table_name like '%moderation%'
            or t.table_name ~ '(^|_)(un)?ban(s|ned|list)?(_|$)')
     order by t.table_name
  loop
    execute format('select count(*) from public.%I where lower(user_id::text) = $1',
                   rec.table_name) into n using uid::text;
    if n > 0 then
      retained := retained || jsonb_build_object(
        'retained_user_id.' || rec.table_name, n);
    end if;
  end loop;

  for rec in
    select * from (values
      ('global_messages',       'sender_id'),
      ('guild_messages',        'sender_id'),
      ('private_messages',      'sender_id'),
      ('private_messages',      'receiver_id'),
      ('market_transactions',   'seller_id'),
      ('market_transactions',   'buyer_id'),
      ('player_asset_transfers','sender_id'),
      ('player_asset_transfers','receiver_id'),
      ('pvp_challenges',        'challenger_id'),
      ('pvp_challenges',        'opponent_id'),
      ('pvp_matches',           'challenger_id'),
      ('pvp_matches',           'opponent_id'),
      ('etranom_pvp_matches',   'player_id'),
      ('etranom_player_bans',   'player_id'),
      ('etranom_player_bans',   'banned_by'),
      ('etranom_admin_audit_logs','admin_user_id'),
      ('etranom_admin_audit_logs','target_user_id')
    ) as v(table_name, column_name)
  loop
    if to_regclass('public.' || rec.table_name) is null then continue; end if;
    select exists (select 1 from information_schema.columns
                    where table_schema = 'public'
                      and table_name = rec.table_name
                      and column_name = rec.column_name) into has_col;
    if not has_col then continue; end if;
    execute format('select count(*) from public.%I where lower(%I::text) = $1',
                   rec.table_name, rec.column_name) into n using uid::text;
    if n > 0 then
      retained := retained || jsonb_build_object(
        rec.table_name || '.' || rec.column_name, n);
    end if;
  end loop;

  return jsonb_build_object(
    'deleted_rows', deleted_total,
    'deleted_by_table', per_table,
    'retained_shared', retained,
    'auth_account_retained', true,
    'user_id', uid);
end;
$$;

revoke all on function public.etranom_fresh_start_v178() from public, anon;
grant execute on function public.etranom_fresh_start_v178() to authenticated;
