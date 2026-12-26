# v1430 whole-world traversal roots

Disposable harness (portrait 412x915, real Supabase, fresh account):
signup, create, wait all 251 modules, then traverse 27 interiors
(11 Ash + 16 settlement), city, 3 settlements, outside and all
50 danger areas (regions 1-10 x 5), probe spawn collision, prop
collision, monster spawns (8/area), locked region-2 travel refusal,
live battle foe+target, Q/W/E/R, presence.

Roots found and fixed:
1. `drawHero` faulted every frame: `_itemSig1301` is local to
   `precomposedHero1271` but `drawHero` read it for pose100
   equipSig. Fault count 311 before traversal, 0 after fix.
2. Animation modules v1282/v1283 read `compPos.phase` while
   compPos is null for heroes without a companion.
3. `__animFrames1368` guard dereferenced `__animFrames1373`
   before the animation module landed (9 sites).
4. Settlement interiors (16 buildings) had no separate living
   props and no prop collision; only Ash 11 did. New module
   `world-traversal-v1430.js`: themed separate sprite props,
   depth-split around hero, exact ellipse collision, exit lane
   open. Plates/keepers/guest preserved, not repainted.
5. Telegram Mini App URL was stale at v1421; now v1430 (bot
   still not live: BotFather + secure token/secret + webhook).

Honest limits: harness traversal is not live visual proof;
interiors/settlements/regions plates preserved not repainted;
FPS 60 and real-phone proof still owed; sky west 20:00-20:15
Tehran disposable scroll only if account isolation is proven,
never sign Eron out. No SQL. Eron/checker untouched.
