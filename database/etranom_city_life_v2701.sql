-- ETRANOM V2701 city life: bank/fishing/cooking/pet/mine/arena/login/title (run in Supabase project Etranom)
create table if not exists public.etranom_city_life(user_id uuid primary key, bank_gold int not null default 0, fish int not null default 0, meals int not null default 0, pet_level int not null default 1, mine_depth int not null default 0, arena_wins int not null default 0, login_streak int not null default 0, title text, updated_at timestamptz not null default now());
alter table public.etranom_city_life enable row level security;
drop policy if exists etranom_city_life_own on public.etranom_city_life;
create policy etranom_city_life_own on public.etranom_city_life for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
