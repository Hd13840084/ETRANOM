-- ETRANOM V3251-V3340 auction / professions / daily chain
create table if not exists public.etranom_auction_listings(
  id uuid primary key default gen_random_uuid(), seller_id uuid, item_name text not null,
  price int not null check(price>0), fee int not null default 0, status text not null default 'open',
  created_at timestamptz not null default now());
create table if not exists public.etranom_professions(
  user_id uuid, profession text not null, level int not null default 0, xp int not null default 0,
  primary key(user_id,profession));
alter table public.etranom_auction_listings enable row level security;
alter table public.etranom_professions enable row level security;
