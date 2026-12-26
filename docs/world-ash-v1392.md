# v1392 — World section 1 + urgent live v1389 faults

Eron approved all five world designs 2026-12-26 13:54 Tehran
(«تأیید می‌کنم، هر پنج طرح جهان را اعمال کن»). Order: Ash City/building
kit -> interiors -> settlements/houses -> Region 1, exact-link live
gate each section.

## World section 1 (repo)
- `assets/world-kit-v1392.webp`: separate sprite entities flood-fill
  alpha-cut from the approved building-kit design (guild hall, forge,
  fire temple, market stall, house + 5 tints, door, roof, lantern,
  sign, crates, awning, barrel, fence, planter, bench). Whole design
  image is never laid over the map; no English captions in game.
- `assets/world-ash-v1392.js` (module 244): all 11 Ash City buildings
  draw as one volumetric sprite on their measured footprint with
  contact shadow, hero-behind fade, warm window glow; 16 street props
  (lanterns with flicker, benches, planters, barrels, crates, fences,
  signs) as separate placed entities with exact circle collision.
  One drawImage per entity, atlas decoded once.

## Urgent live v1389 faults (repo)
- FPS avg17 root chain: module loader `setTimeout(0)` starved rAF
  (243 parses back-to-back between frames) -> loader yields a real
  frame per slice, preload ahead 6; wedged depenetration 272 ->
  bounded 64 solidAt probes; interior extended backdrop half-scale
  (4.9Mpx -> 1.2Mpx); depth front piece only for the solid the hero
  stands behind. `window.__frameCost1392` records actual final-frame
  scene ms + loader state (dev hook, never badge).
- Treadmill: final draw ignored `hero.blocked1389` and `hero.running`
  -> both passed through; cycle follows actual displacement.
- Arm swing: shoulder band counter-swing 1.7px -> 5.5px screen,
  rifle follow 3px -> 10px, hands stay on grip.
- Collision/depth: market exit-lane bypass began at y1360 inside the
  centre-stall front (1338), hero walked onto stall/planter/crate;
  lane now starts y1410 south of every furniture front.
- Input: stale `panelOpen` with hidden panel drained keyboard taps
  and ground click every frame -> self-heal before drain.
- Navy right strip first load/reload: margins showed CSS navy
  gradient before plate decode -> warm interior ground fill.
- Skill/cast unity: cast anticipation frames play through the whole
  cast in final draw (`hero.castStart1392/castDur1392`), release frame
  syncs with projectile spawn at finish; FPS cache preserved.

## States
- Repo: test `tests/v1392-world-fps.test.mjs` PASS (real world-module
  draw path, 11 buildings + props + collision), 11 inline scripts
  parse, changed JS syntax OK.
- Supabase: no SQL run (old SQL never rerun).
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1392 must be
  checked strict observation/short walk: FPS>60 after warmup, arm
  swing, no treadmill, no crate/planter overlap, keyboard tap +
  ground click move, no navy strip, Ash City kit buildings/props.
  Sky west 14:00-14:15 Tehran disposable account/scroll only.
  Eron/checker untouched.
