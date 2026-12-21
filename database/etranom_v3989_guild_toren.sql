create table if not exists public.etranom_v3989_guild_toren_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  guild_hall_tier int not null default 1,
  guild_banners int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_v3989_guild_toren_progress enable row level security;
drop policy if exists "etranom_v3989_guild_toren_progress_own" on public.etranom_v3989_guild_toren_progress;
create policy "etranom_v3989_guild_toren_progress_own" on public.etranom_v3989_guild_toren_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
