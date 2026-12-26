# v1396 — Live v1395 faults root-fixed

Live v1395 proved single label + readable minimap first frame, but
FPS warmup 11 avg ~33-34 worst 24-29 reload 10, giant dark Darya
panel/purple strands first frame + reload, Ren missing body with
separate shadow and one-letter label, W no move, hero stuck on gate
pillar, ring floating on gate/crate/planter, collision failed,
Darya feet black specks/strands.

Roots fixed in the actually-live paths:

1. **NPC body/shadow/label.** `drawNpc1370` painted the contact
   shadow before checking the sheet cell, and
   `__drawMatureInteriorNpc1297` returned success even when no body
   drew, suppressing the interior fallback (Ren shadow-only).
   Shadow now paints only with a body; missing cell returns false
   and fallback owns the frame. NPC cell cutting keeps only the
   largest alpha component (detached neighbour/shadow fragments =
   panel/purple strands/specks cleared) and clears baked near-black
   shadow wings outside the boot columns. Interior NPC label width
   is font-state keyed with a minimum plate width (full name fits).
2. **Interior panel/strands.** The reused backdrop canvas kept the
   previous building's extended mirrored layer when only the cache
   key changed; ext layer now invalidates with the plate. The
   radial-masked rectangular furniture depth piece (same panel root
   as city v1395) is deleted; hero+ring ghost at .55 behind
   furniture, label never covered.
3. **W no move.** The capture-phase combat key handler ate Q/W/E/R
   whenever a stale target/foe survived into city/interior. Skill
   keys now only capture in combat scenes (danger/bossroom/sky);
   WASD is movement in safe scenes. Stale overlay hero ring also
   suppressed without foes (sole world depth ring).
4. **Collision/ring/stuck.** Movement probed only the hero centre,
   so the 44px ring/feet entered gate pillar/crate/planter and
   wedged. `moveHero` now probes the whole footprint (±18, ±8),
   depenetration exits the footprint. Gate pillar collision r25→38
   (body + footprint). World-kit props had collision but never drew
   in city (invisible bodies); they are now separate depth-sorted
   entities, visible body = collision body, ellipse margin widened
   to feet. Interior exit-lane bypass moved south of every
   furniture front (y1410→1510).
5. **FPS.** Interior backdrop: direct 1:1 plate crop inside the
   room, warm fill/mirrored strips only for margins (was full
   viewBox fill + half-scale extended blit every frame); depth
   piece raster deleted. NPC framePose quantized-cached (was
   allocated per NPC per frame). Frame-cost hook now records sim,
   loader and solid-cache beside scene cost. Repo cannot prove
   FPS ≥60; live gate decides.

Preserved: every item fully designed as part of the character in
every race/class/customization/set/animation/direction combination;
every skill its own exact compatible detailed animation. No SQL;
Eron/checker untouched; disposable tests only.

## States
- Repo: `tests/v1396-live-faults.test.mjs` PASS (footprint probes,
  NPC no-body/no-shadow, W guard, backdrop/depth/lane, props).
- Supabase: unchanged, no SQL run or rerun.
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1396 — parent
  strict gate: Ren/Darya whole bodies + full labels frame one and
  reload, no panel/strands/specks, W + arrows displace, stops
  beside gate pillar/crate/planter never on top, ring attached,
  FPS ≥60 sustained after warmup. Then approved interiors section,
  settlements/houses, Region 1. Sky east 17:00 Tehran disposable
  scroll only, never sign Eron out.
