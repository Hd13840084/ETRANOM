-- ETRANOM v1146: plot-claim execute-grant repair.
-- Run ONCE in Supabase SQL editor (project Etranom) ONLY if a
-- disposable authenticated account still gets
--   401 / 42501 permission denied for function
--   etranom_outside_claim_v217
-- after v1146 (that proves the live grant, not the client
-- session role, is broken). Idempotent; deletes nothing,
-- touches no hero, coin, plot or save.
begin;
grant execute on function
  public.etranom_outside_claim_v217(integer, integer, text)
  to authenticated;
grant execute on function public.etranom_outside_map_v217()
  to authenticated;
grant execute on function
  public.etranom_outside_canonical_v959(integer, integer)
  to authenticated;
commit;
notify pgrst, 'reload schema';
