# v1446 body opaque root (live v1444 turquoise transparent)

Live v1444: body turquoise semi-transparent whole 60s, stairs visible
through legs, despite v1444 alpha255 claim. No FPS work. Eron untouched,
not signed out. No SQL.

## Exact live draw path
Interior repaint (main) -> anim-skill-item-v1429 drawHero -> balanced atlas
cell. Caller alpha is 1; ghost .55 already deleted v1441. The fault was
inside cell extraction, added v1442/v1444:
- v1442 largest-connected-component-only kept just 17-50% of many race
  bodies (measured on the atlas: dragonkin 17%, vampire 22%, lava 23%,
  shadow 23%, goblin 28%, human 41%, orc 84%) because painted bodies
  split at alpha<=24 seams. Legs/limbs were deleted, so stairs showed
  through.
- v1444 alpha<128 clearing ate sheer limbs/gown further.
- design1442 colour filter washed the remaining body turquoise.

## Fix
- Keep every real body component; delete only small (<2% visible)
  neighbour-bleed fragments touching the cell edge. Measured kept
  98-100% for all 30 races.
- Body alpha boosted (90+a*1.5, cap 255) and body strips double-drawn:
  sheer painted design composites opaque (effective alpha mean ~0.9+).
- Hero alpha forced 1 in anim path and races fallback; no entrance/depth
  ghost. Body filter none: race identity colour exact, orc stays green
  as live v1441; customization colours live in integrated features.
- Races fallback path double-draws the cell opaque too.

## Proof / limits
- tests/body-opaque-v1446.test.mjs PASS (real module execution + path
  assertions). Pixel measurement above from the actual atlas file.
- Honest: jsdom cannot decode webp; pixel opacity live proof owed by
  parent on exact v1446 (60s observation, body opaque/stable, stairs not
  through legs). Item9 monsters/battle resumes after this fix.
