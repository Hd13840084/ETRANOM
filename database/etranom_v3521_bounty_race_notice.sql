-- ETRANOM V3521-V3610 bounty, mount race, notice contracts
create table if not exists public.etranom_bounty_board (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  bounty_name text not null,
  gold int not null default 0,
  xp int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_mount_races (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  won boolean not null default false,
  speed int not null default 0,
  rival_speed int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_notice_contracts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  contract_name text not null,
  gold int not null default 0,
  reputation int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.etranom_bounty_board enable row level security;
alter table public.etranom_mount_races enable row level security;
alter table public.etranom_notice_contracts enable row level security;
drop policy if exists etranom_bounty_own on public.etranom_bounty_board;
create policy etranom_bounty_own on public.etranom_bounty_board
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists etranom_race_own on public.etranom_mount_races;
create policy etranom_race_own on public.etranom_mount_races
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists etranom_notice_own on public.etranom_notice_contracts;
create policy etranom_notice_own on public.etranom_notice_contracts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
