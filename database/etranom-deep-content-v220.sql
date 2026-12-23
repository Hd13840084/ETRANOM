-- ETRANOM v220: ژرفای خاکستر (dungeons, ancient tower, hidden ruins)
-- Server mirror of deep progress; game remains playable from cloud save
-- until this runs. Idempotent, one transaction.
begin;
create table if not exists public.etranom_deep_progress_v220 (
  user_id uuid primary key,
  depth integer not null default 0 check (depth >= 0),
  keys integer not null default 0 check (keys >= 0),
  tower_best integer not null default 0 check (tower_best between 0 and 20),
  clears jsonb not null default '{}'::jsonb,
  hidden jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_deep_progress_v220 enable row level security;
drop policy if exists etranom_deep_progress_v220_own
  on public.etranom_deep_progress_v220;
create policy etranom_deep_progress_v220_own
  on public.etranom_deep_progress_v220
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
commit;
