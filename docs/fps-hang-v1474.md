# v1474 item2 phone hang / FPS collapse seconds after entry

Eron 2026-12-27 00:38 Tehran: «بازی پس از چند ثانیه گیر میکنه و
Fps به شدت افت میکنه». FPS work reordered for this fault, inside
item2. Phone v1472 was FPS56 avg52 worst30 (915x342, Chrome bars).

Measured roots (simulation + code audit; no live-browser profile was
available to this agent, phone proof still owed):

1. Clarity climb: perfAdapt raised phone perfScale .72->.82->.92->1
   at sustained FPS>=55 (steps at ~2.5s/5s/7.5s). Backing at
   915x412, DPR capped 2.25: 989k -> 1.91M px (+93%), each step
   reallocating canvas, copying the frame and invalidating
   backdrop/plate caches. With v1473 fullscreen (342->412 CSS px
   high) raster area vs the proven 56fps state grew ~2.3x within
   seconds of the first touch. Fix: phone cap = .72, the proven
   sharp start scale (clarity only returns to it after a collapse
   drop; no blur below the proven state), phone backing budget
   2.4M -> 1.15M px. Large screens unchanged (cap .95).
2. Loader: 256 modules / 4.43MB execute after entry in 8ms slices,
   yield waited a whole rAF per slice, so module work stole ~8ms
   of every frame for seconds. Fix: 6ms slices, macrotask yield
   (rendering runs when due, loader finishes sooner).
3. warmOutside at 20s (FPS>=40) fired all 8 outside plates
   high-priority at once, incl. outside-new-houses 2048x4276
   (33.4MiB decoded). Fix: one low-priority plate per 400ms,
   FPS rechecked, houses atlas last in queue order.
4. Fullscreen could trigger on auth/first touch during entry and
   loader; now only after entered + modules done, next in-game
   touch requests it. HUD unit dvh->svh so Chrome-bar animation
   does not recalc all HUD styles per frame; same compact model.
5. Main script URL stayed ?v=1471 while preload bumped each
   version: phone executed immutable-cached old main and
   downloaded an unused new main (~480KB) every version. Preload
   and script are both ?v=1474 now.

Preserved: item1 body/label, v1473 compact zero-overlap HUD model
(915x342 hud20.1%, 915x412 18.9%, 412x915 19.3%, overlaps[]),
fullscreen behaviour in game, entry/auth/save, world detail.
No extra buttons, no SQL, Eron untouched/not signed out.
Test tests/fps-hang-v1474.test.mjs PASS (sustained-56 simulation:
scale stays .72, backing 989,346px vs 1,908,000 after climb);
hud-responsive-v1473 PASS. Older portrait-hud-v1472 /
hero-item1-final-v1471 tests already fail on version/label asserts
from v1473, unchanged by this stage.
Honest limit: root measured by simulation/audit, not a phone
profile. Parent live check + Eron phone proof required before
item2 tick; do not claim phone FPS fixed.
Link https://etranom.pages.dev/?v=2026-12-27-etranom-v1474
