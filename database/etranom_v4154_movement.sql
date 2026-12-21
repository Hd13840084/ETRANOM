-- V4154 movement-first: player map position + walk-in claims, owner RLS
create table if not exists public.etranom_player_position (
  user_id uuid primary key references auth.users(id) on delete cascade,
  area text not null default 'ash_city',
  pos_x double precision not null default 0.5,
  pos_y double precision not null default 0.58,
  inside text,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_position enable row level security;
drop policy if exists "own position" on public.etranom_player_position;
create policy "own position" on public.etranom_player_position
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create table if not exists public.etranom_walk_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  claim_key text not null,
  claimed_at timestamptz not null default now(),
  primary key (user_id, claim_key)
);
alter table public.etranom_walk_claims enable row level security;
drop policy if exists "own walk claims" on public.etranom_walk_claims;
create policy "own walk claims" on public.etranom_walk_claims
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
