# v1380 live v1379 faults — roots and fixes

Live v1379 (FPS warmup 46 -> 60-74 avg ~71, kept): tofu squares + "VIGAT"
on skill buttons, bottom navy band becoming stretched wavy streak strip,
diagonal second barrel, ring centre below feet + second empty exit ring,
hero narrower than Ren/Darya with small off-axis label vs huge NPC plates,
Ren shadow detached, Darya on crate edge, sliding walk, minimap labels on
player marker, right-edge seam/clipped HUD icons.

Roots found by measuring the actual assets/code:
1. Tofu/VIGAT: class-skill sheet A is 10 columns, sheet B 6 columns; CSS
   assumed 7, so crops drifted into neighbouring cells. Worse, skill-cluster
   CSS forced `.atlasIcon` (ui atlas, own size 800% 600%) to 700% 500%, so
   ui-atlas design-sheet labels bled into buttons — "VIGAT" is a fragment
   of the sheet's "NAVIGATION" label. Fixed: exact per-sheet grid inline,
   atlasIcon keeps 800% 600%, rim mask over sheet-label bleed, English key
   `<small>` element removed from both HUD renders (not just hidden).
2. Bottom strip/right seam: frame has no base fill (FPS) and interior plate
   blit covers only plate bounds; outside it stale frames smeared into
   streaks after movement, boot navy before. Fixed: one cheap backdrop
   fillRect over the viewBox every interior frame before the plate blit.
3. Diagonal barrel: inherent in the gunner body sprite; the horizontal
   rifle overlay is transparent around the barrel so it could never cover
   it. Fixed at root: measured barrel polygon erased (destination-out) from
   a cached offscreen body copy; grip hand and supporting hand spared.
4. Ring: crop soles sit 14/476 above crop bottom and body bobbed over a
   static ring. Body shifted so soles land on py-bob; ring/shadow centre
   exactly py (ground point, no bob). Exit ring now rx17 alpha .26 faint
   marker only.
5. Hero width 1.10W -> 1.18W (height kept); head axis measured at crop
   x .374, dest shifted +.13W so head/feet axis = hero.x and the label
   centres on the head. NPC plates 13px/26h -> 11px/22h name-only (glyph
   prefixes removed), hero plate 17 -> 16: sizes harmonised.
6. NPC shadow centre ny+3 -> ny-1 (at soles). Darya guest [.36,.85] ->
   [.40,.865], route amplitude 110 -> 80: open floor, clear of keeper.
7. Walk: pure `__walkPose1380` — lower body leg swing ±4.2px alternating,
   arms counter-swing, bob 2.4. Test samples sign/amplitude. Still
   unified-sprite deformation, not separate painted limb frames.
8. Minimap keeper/guest/exit tags offset outward and pushed >=40px clear
   of the player marker when hero is near.
9. HUD inset guard: quick/skills right 14px + safe-area, minimap clear of
   quick column, qb labels clipped inside frame.

Cache: only the three changed modules bust to ?v=1380; warmup stability kept.
Honest limits: live proof owed by parent on exact v1380 link (this builder
cannot operate the live browser); diagonal-erase polygon measured on human
row, other race rows use the same relative polygon unproven; no SQL;
checker v1305 untouched; Eron's hero untouched.
