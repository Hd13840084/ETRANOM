-- ETRANOM v150 online account (design shown first, approved by Eron)
-- The client uses the existing Supabase Auth accounts, player_profiles,
-- game_saves and etranom_save_game_state_v1643. Realtime Presence needs no
-- table and writes nothing to the database, keeping Disk IO light.
-- This migration is safe/idempotent: it only verifies prerequisites and
-- grants authenticated users execute on the existing save RPC if present.
do $$
begin
  if to_regclass('public.player_profiles') is null then
    raise exception 'ETRANOM prerequisite missing: public.player_profiles';
  end if;
  if to_regclass('public.game_saves') is null then
    raise exception 'ETRANOM prerequisite missing: public.game_saves';
  end if;
  if to_regprocedure('public.etranom_save_game_state_v1643(jsonb,timestamptz)') is not null then
    execute 'grant execute on function public.etranom_save_game_state_v1643(jsonb,timestamptz) to authenticated';
  end if;
end $$;
