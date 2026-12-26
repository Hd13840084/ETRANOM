# v1480 item2 exact layout desktop+phone, toast pill, ceiling snap (2026-12-27 Tehran)

Link: https://etranom.pages.dev/?v=2026-12-27-etranom-v1480

## Live v1479 faults fixed (desktop 1920x959 + Eron phone v1478)
- Badge two-line visible and NPC labels compact were good, but minimap/orbs
  tiny/low-readable on desktop, one quick button half-clipped, skill bottom
  row clipped, tall cloud-sync panel covered centre, ceiling probe read
  false سقف 46-48 and capacity swung 18-535. Eron phone v1478: FPS60
  ceiling60, 5.9ms, توان169; he ordered exact button arrangement.
- Roots: `--hudU` capped 36px and minimap capped 68px at every viewport
  (phone unit on a 1920px screen); skill extents ended exactly at the
  container edge with 10px margin and outline/shadow past it; toast had no
  compact pill geometry in the final cascade; ceiling came from the minimum
  rAF interval (21ms in a slow browser = frame time, not vsync -> 46Hz),
  compounded by a per-frame min-interval ceiling; ms sample swung raw.

## Fix
- HUD unit scales up on large screens: `--hudU` clamp 23-54px, minimap
  cap 124px (portrait cap 68px), orbs/quick 0.92u (50px desktop), badge
  font clamp 10-16px, orb text scales. Phone sizes unchanged
  (915x412 u30.5, 412x915 u35).
- Exact rects everywhere: minimap exact box top-right, quick 2x2 clear of
  it with 12px gap, transform/margin zeroed; skill container 3.62u with
  14px right/bottom safe margins, every slot inside; left column below the
  taller desktop badge; pill row below toast; portrait quest below toast.
- Cloud/online/save toast: compact pill top-centre below orbs
  (portrait below pill row), max-height 46px, auto-dismiss 2.6s, never a
  tall centre panel covering hero.
- Ceiling snap: 120 empty-rAF intervals must cluster within 10% of a
  plausible 30/60/90/120/144/165Hz vsync with no faster cadence, else
  سقف — and retry (max 4). Per-frame min-interval ceiling removed.
  توان/ms EMA-smoothed (alpha .12 per 500ms, change clamped ±40% before
  smoothing); basis still measured frame-work totalMs, documented here.
- Frame-work cuts toward <=3.3ms on phone (was 5.9ms/توان169): diagnostic
  drawImage/fillText/gradient/timer wrappers now install only with ?diag
  (they taxed every draw in normal play); DOM gate 5Hz -> 2.5Hz
  (MutationObserver still instant). No quality/detail deletion.
- Stale `assets/main.js?v=1478` script tag corrected to v1480.

## Proof (repo, not live/phone)
- tests/hud-exact-v1480 PASS: executes real badge/snap/smooth functions
  (60/90/120Hz clusters snap; slow-browser min-21ms and 46Hz cadence
  return dash; ms steps bounded); layout model at 1920x959, 1920x1080,
  915x412, 915x342, 844x390, 740x360, 412x915, 360x740: zero overlap,
  centre free, every rect+slot inside with margin; desktop mini124,
  orbs50, quick106; actual CSS cascade values asserted.
- tests/hud-badge-v1479 (v1480), hud-responsive-v1473, fps-deep-v1478 PASS.
- No SQL, Eron untouched/not signed out, body/entry/save and v1475-v1479
  performance fixes preserved.

## Owed
Parent live-check exact v1480 desktop+phone layout, badge سقف/توان
stability, toast pill, movement/FPS samples + Eron fullscreen phone
screenshot. Item2 unticked until then. Phone ms unmeasured; do not claim
<=3.3ms yet.
