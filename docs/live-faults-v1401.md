# v1401 live v1400 faults root-fix

Live v1400 (2026-12-26 16:28-16:31 Tehran): FPS first 7-10, warmup
avg16 worst8, movement avg17, reload avg15 worst8; Ren label-only
first/reload, Darya incomplete/detached shadow then giant cropped
headless, complete after 10-45s; hero/ring on east wooden/planter/
pillar structure; brown strip all frames; black cage east counter,
Darya strands, black/blue specks.

Roots found in actual final paths:

1. Cage/specks/strands: `assets/world-kit-v1392.webp` alpha cut was
   destroyed (luminance cut: white holes in roofs, fragmented props),
   and settlements/Region1 CELL rects pointed at empty atlas space.
   Rebuilt `assets/world-kit-v1401.webp` from the approved v1383
   building-kit sheet by dark-background flood-fill with foreground
   barrier, hole fill and component filter (same layout/rects);
   CELL rects unified with world-ash SPR. Tool:
   `tools/build-world-kit-v1401.py`, crops visually checked.
2. NPC label-only/giant: old 19x160 `drawFrame` fallback still lived
   in base drawInterior, city interiors, settlement interiors
   (unconditional labels) and base city drawNpc. All deleted; early/
   mature correct 4x3 cell are sole painters, label only with body.
   Danger module now shares the same decoded NPC Image objects
   (`window.__npcSheets1401`); walk phase is the real phase, not
   constant |nx|/132 (static split-leg strands).
3. Brown strip + interior FPS: backdrop was a 1408x1760 intermediate
   canvas plus 9-copy mirrored ext canvas, margins flat-filled.
   Now the plate is crop-blitted directly and margins are mirrored
   real plate pixels on every side; no flat fill, no ext canvas.
4. Collision: wide exit-lane bypass (y>1510, |x-exit|<96) skipped
   solids and plate bottom crate/wall bands had no solid; interior
   props sat on those structures. Lane is the real doorway only,
   bottom bands + gate pillars solid, props on open south aisle.
5. FPS/reload: sw.js itself was HTTP-cached (register now versioned
   + updateViaCache none); NPC/hero/kit/interior sheets join SW
   precache; interior plates (no query) are cache-first.

Honest scope: repo fix + test only until exact-link live check.
No SQL. Eron/checker untouched. Regions 2-10 chain next.
