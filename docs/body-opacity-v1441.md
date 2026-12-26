# v1441 item3 body opacity/race consistency (2026-12-26 Tehran)

Live v1440: hero started opaque green bulky, seconds later white-blue
ghost semi-transparent, fading toward invisible by 60s. No FPS work.
Eron untouched/not signed out, no save recovery, no SQL.

Exact roots:
- Two body systems: early main/final detailed draw used a 4-row
  hash approximation (ice -> row 3, green bulky demon row); the late
  anim-v1429 module then drew the exact balanced ice cell (white-blue).
  Module load delay = visible design switch seconds after entry.
- Ghost alpha: interior depth path and city behind-building path drew
  hero+ring at globalAlpha .55 indefinitely while behind furniture/
  gate; anim-v1429 honoured caller alpha, equipment/gun inherited it.
- Cache: anim-v1429 file changed in v1440 but its module query stayed
  ?v=1429 (immutable), so the v1440 race/alpha fix could be served stale.

Fix:
- main.js loads/preloads the balanced race atlas high-priority, entry
  sprite wait includes it; drawDetailedHero1372 draws the exact race
  cell (same design late module uses) at alpha 1 from the first frame
  for every race except human gunner (unified rifle body preserved).
  Atlas pending = no wrong temporary body.
- anim-v1429: alpha forced 1 except genuine building-entrance fade;
  equipment and gun drawn at the same alpha.
- Interior/city ghost .55 deleted: depth order only, body opaque.
- Module queries bumped to ?v=1441 for anim/races/interior/map-root.

Proof: tests/body-opacity-v1441.test.mjs PASS. Disposable portrait
412x915 harness vs real Supabase, ice hero: signup 3394ms, create
1005ms; samples entry/10s/30s/60s all race1257=race=ice, heroAlpha=1,
entrance=false, ghost55 alpha sets=0, scene faults 0, badge v1441.
Honest limit: jsdom canvas stub does not decode webp, so pixel opacity
is not proven by harness; parent live visual check owed.
Sky north 21:30-21:45 Tehran disposable scroll only if isolation
proven, never sign Eron out.
