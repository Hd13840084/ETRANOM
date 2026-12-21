-- ETRANOM V3431-V3520 bank, faction reputation, treasure hunt
create table if not exists public.etranom_bank_vault (
  user_id uuid primary key references auth.users(id) on delete cascade,
  bank_gold bigint not null default 0 check (bank_gold >= 0),
  last_interest_day date,
  updated_at timestamptz not null default now()
);
create table if not exists public.etranom_faction_reputation (
  user_id uuid primary key references auth.users(id) on delete cascade,
  reputation int not null default 0 check (reputation >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.etranom_treasure_hunts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  tier text not null,
  gold int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.etranom_bank_vault enable row level security;
alter table public.etranom_faction_reputation enable row level security;
alter table public.etranom_treasure_hunts enable row level security;
drop policy if exists etranom_bank_own on public.etranom_bank_vault;
create policy etranom_bank_own on public.etranom_bank_vault
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists etranom_faction_own on public.etranom_faction_reputation;
create policy etranom_faction_own on public.etranom_faction_reputation
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists etranom_treasure_own on public.etranom_treasure_hunts;
create policy etranom_treasure_own on public.etranom_treasure_hunts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
