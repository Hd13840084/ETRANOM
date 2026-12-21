-- ETRANOM V2338 — cloud sync for daily-board claims + event participation.
-- Merge contract lives in systems/redesign/living-world-v2336.js
-- (mergeDailyClaimsV2338 / mergeParticipationV2338): claims union, score max.
-- RLS: every player reads/writes only their own rows. Idempotent.

create table if not exists public.etranom_daily_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  tehran_day bigint not null,
  activity_id text not null,
  claimed_at timestamptz not null default now(),
  primary key (user_id, tehran_day, activity_id)
);

create table if not exists public.etranom_event_participation (
  user_id uuid not null references auth.users(id) on delete cascade,
  event_id text not null,
  score bigint not null default 0 check (score >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, event_id)
);

alter table public.etranom_daily_claims enable row level security;
alter table public.etranom_event_participation enable row level security;

drop policy if exists etranom_daily_claims_own on public.etranom_daily_claims;
create policy etranom_daily_claims_own on public.etranom_daily_claims
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists etranom_event_participation_own on public.etranom_event_participation;
create policy etranom_event_participation_own on public.etranom_event_participation
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Participation only ever grows (matches the client max-merge contract).
create or replace function public.etranom_upsert_participation(p_event_id text, p_score bigint)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare v_score bigint;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_event_participation (user_id, event_id, score)
  values (auth.uid(), p_event_id, greatest(p_score, 0))
  on conflict (user_id, event_id)
  do update set score = greatest(public.etranom_event_participation.score, excluded.score),
                updated_at = now()
  returning score into v_score;
  return v_score;
end;
$$;
