-- ETRANOM V2307 Supabase fix: presence, guild, market, admin audit tables with RLS
create table if not exists public.etranom_presence (
  user_id uuid primary key, x double precision, y double precision,
  area text, updated_at timestamptz default now());
create table if not exists public.etranom_guilds (
  id uuid primary key default gen_random_uuid(), name text unique not null,
  leader_id uuid, level int default 1, created_at timestamptz default now());
create table if not exists public.etranom_market_listings (
  id uuid primary key default gen_random_uuid(), seller_id uuid,
  item_name text, price bigint, created_at timestamptz default now());
create table if not exists public.etranom_admin_audit (
  id uuid primary key default gen_random_uuid(), admin_id uuid,
  action text, target text, created_at timestamptz default now());
alter table public.etranom_presence enable row level security;
alter table public.etranom_guilds enable row level security;
alter table public.etranom_market_listings enable row level security;
alter table public.etranom_admin_audit enable row level security;
