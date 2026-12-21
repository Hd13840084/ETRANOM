-- ETRANOM V2391-V2395 arena / auction / guild war (RLS on, owner-only writes)
create table if not exists public.etranom_pvp_matches(
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null, rival_name text not null, win boolean not null,
  rating_delta int not null default 0, created_at timestamptz not null default now());
create table if not exists public.etranom_auction_listings(
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null, item_name text not null, price int not null check(price>0),
  fee int not null default 0, sold boolean not null default false,
  created_at timestamptz not null default now());
create table if not exists public.etranom_guild_war_scores(
  id uuid primary key default gen_random_uuid(),
  guild_name text not null, score int not null default 0,
  updated_at timestamptz not null default now());
alter table public.etranom_pvp_matches enable row level security;
alter table public.etranom_auction_listings enable row level security;
alter table public.etranom_guild_war_scores enable row level security;
drop policy if exists etranom_pvp_own on public.etranom_pvp_matches;
create policy etranom_pvp_own on public.etranom_pvp_matches
  for all using (auth.uid()=player_id) with check (auth.uid()=player_id);
drop policy if exists etranom_auction_read on public.etranom_auction_listings;
create policy etranom_auction_read on public.etranom_auction_listings for select using (true);
drop policy if exists etranom_auction_own on public.etranom_auction_listings;
create policy etranom_auction_own on public.etranom_auction_listings
  for insert with check (auth.uid()=seller_id);
drop policy if exists etranom_guild_war_read on public.etranom_guild_war_scores;
create policy etranom_guild_war_read on public.etranom_guild_war_scores for select using (true);
