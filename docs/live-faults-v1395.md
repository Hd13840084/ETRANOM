# v1395 — Live v1394 faults root-fixed in the LIVE painters

Load order traced first (index inline, then 244 modules in sequence;
map-root module 78, danger 140, final-draw 242, world-ash 243).
Live city painter is map-root `drawCity`; world-ash buildings/props
never draw in city (only its `solidAt` wrapper is live) — v1393/v1394
fixed several dead paths. Live v1394 faults and roots:

1. **Double hero label first frame.** Before map-root/final load,
   label painters live-faults-v744 and city-masterpiece-v792 painted
   the world hero plate AND the index final screen plate (their
   `undefined` return also triggered the index direct plate).
   Single-stamp rule now in both painters (world swallowed, screen
   unqueued) + index direct plate stamp-guarded. Single from frame
   one in every loader stage.
2. **Minimap place labels unreadable first frame.** Live city
   minimap is live-faults-v309 `drawMini` (index gate was dead
   behind wrappers); its static cache baked Vazirmatn tags before
   the Persian subset loaded and the key never invalidated. Font
   state in the static key, Tahoma-only tags/title meanwhile, and
   `document.fonts.check` now uses a Persian sample (latin sample
   passed early) in v309, index and final interior minimap.
3. **Behind gate roof/fence edge** (label vanished, green fragmented
   strands, bright stretched ring, green/red grid panels): map-root
   front piece redrawn clipped to a 152×160 rect at alpha .38 over
   the static layer. The piece box includes grass/arch-opening
   pixels (green strands over the body), feather-mask pixels
   composite twice inside the rect (hard panel edge, grid texture),
   the clip covered the label anchor, and nearRing + gate-glow
   painted bright over the roof. No piece is redrawn over the hero
   now: hero+ring ghost at .55 as one depth unit (final `drawHero`
   respects caller alpha), building/gate opaque in the static
   layer, nearRing/gate-glow suppressed while behind (gate label
   kept), screen label never covered.
4. **FPS dips 54/56/58, worst 48:** removed the per-frame front
   piece raster, walk-frame LRU hit `indexOf+splice+push` over up
   to 512 entries for hero+every NPC every frame (FIFO now), and
   `flushLabels` filter+sort allocation per frame. Display not
   faked; repo cannot prove FPS ≥60.
5. **Specks/blob:** measured ash NPC sheet — Mira cell10 baked dark
   hem ~200px wide in a 448 cell (61px at H96) plus the 54px code
   shadow stacked into the wide black blob; code shadow narrowed
   to 38px feet width in danger `drawNpc1370`. Nara coloured
   pixels are baked hem pixels in cell1, same stack reduced.
   Barrel/fence black specks are in the baked plate/piece feather
   and not separately identifiable in code — not invented; panel
   removal may clear part. Recheck live.

## States
- Repo: `tests/v1395-live-faults.test.mjs` PASS (extracted v744/v792
  label painters single-stamp, extracted v309 minimap font gate +
  rebuild, real final-draw ring/body ghost alpha, 11 inline parse).
  v1394 test superseded: it asserts v1394 version strings and the
  clip-rect redraw removed here.
- Supabase: no SQL run (old SQL never rerun).
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1395 — parent
  strict gate: single hero label first frame, minimap labels
  readable first frame, behind gate/building hero+ring ghost whole
  with label visible and no panel/strands/bright detached ring,
  green/red panels gone, Mira/Nara feet, barrel/fence specks,
  FPS ≥60 sustained worst-after-warmup, keyboard/collision
  unregressed. Then interiors section (approved order Ash/kit →
  interiors → settlements/houses → Region 1). Eron/checker
  untouched.
