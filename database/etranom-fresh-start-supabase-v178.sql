-- ETRANOM v178: fresh start deletes everything of the signed-in player
-- from the Supabase database (hero profile, cloud save, progress and every
-- other public row owned by that user). The auth account itself stays, so
-- the player signs in with the same email and creates a brand-new hero.
-- Run once in Supabase Dashboard -> SQL Editor. Until then the game client
-- falls back to deleting game_saves + player_profiles directly.

create or replace function public.etranom_fresh_start_v178()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  rec record;
  deleted_total bigint := 0;
  n bigint;
  pass int;
  progress boolean;
  last_error text := '';
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;

  -- Delete every row owned by this player in every public table that has a
  -- uuid owner column. Several passes so foreign-key order does not matter:
  -- child rows go first in an earlier pass, parents in a later one.
  for pass in 1..12 loop
    progress := false;
    for rec in
      select c.table_name, c.column_name
      from information_schema.columns c
      join information_schema.tables t
        on t.table_schema = c.table_schema and t.table_name = c.table_name
      where c.table_schema = 'public'
        and t.table_type = 'BASE TABLE'
        and c.data_type = 'uuid'
        and c.column_name in ('user_id','player_id','owner_id','seller_id',
                              'sender_id','receiver_id','creator_id',
                              'leader_id','buyer_id','challenger_id',
                              'opponent_id','from_user_id','to_user_id')
    loop
      begin
        execute format('delete from public.%I where %I = $1',
                       rec.table_name, rec.column_name) using uid;
        get diagnostics n = row_count;
        if n > 0 then
          deleted_total := deleted_total + n;
          progress := true;
        end if;
      exception when others then
        last_error := rec.table_name || '.' || rec.column_name || ': ' || sqlerrm;
      end;
    end loop;
    exit when not progress;
  end loop;

  -- The two core rows must be gone, otherwise report honestly.
  if exists (select 1 from public.game_saves where user_id = uid)
     or exists (select 1 from public.player_profiles where user_id = uid) then
    raise exception 'fresh start incomplete: %', last_error;
  end if;

  return jsonb_build_object('deleted_rows', deleted_total, 'user_id', uid);
end;
$$;

revoke all on function public.etranom_fresh_start_v178() from public, anon;
grant execute on function public.etranom_fresh_start_v178() to authenticated;
