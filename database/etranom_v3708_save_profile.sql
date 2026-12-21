-- ETRANOM save profile sync
create table if not exists public.etranom_player_save_profile (
  user_id uuid primary key references auth.users(id) on delete cascade,
  profile_score int not null default 0, cloud_saves int not null default 0, sound boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_save_profile enable row level security;
drop policy if exists etranom_player_save_profile_own on public.etranom_player_save_profile;
create policy etranom_player_save_profile_own on public.etranom_player_save_profile
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
