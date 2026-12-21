-- ETRANOM V5341-V5430 walk-only ردپای شکار
create table if not exists public.etranom_walk_tracks_v5341 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_tracks_v5341 enable row level security;
drop policy if exists "etranom_walk_tracks_v5341_own" on public.etranom_walk_tracks_v5341;
create policy "etranom_walk_tracks_v5341_own" on public.etranom_walk_tracks_v5341
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
