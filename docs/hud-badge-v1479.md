# v1479 item2 exact badge + exact button layout (2026-12-27 Tehran)

Link: https://etranom.pages.dev/?v=2026-12-27-etranom-v1479

## Live faults fixed (browser v1478 + Eron fullscreen phone screenshot)
- Badge ms/توان/سقف invisible in browser: CSS `max-width:34vw + nowrap +
  ellipsis` truncated the long line (portrait cap 104px hid most), and at
  browser FPS 8-16 frame intervals 62-125ms never passed the <50ms ceiling
  gate, so سقف never appeared. Phone badge did show all numbers
  (FPS 60 ~58 ↓58 • 5.9ms • سقف 60 • توان 169).
- Minimap missing top-right in fullscreen landscape: old
  `@media(max-height:500px){#mini{display:none}}` hid it in every landscape
  phone; the v1473 HUD rule never restored `display`.
- Skill cluster clipped right/bottom: slot extents 3.55-3.6u overflowed the
  3.4u container; mount slot had no position at all.
- NPC labels oversized (~25px plates vs 11px hero plate).

## Fix
- Badge two exact lines, never ellipsised, fields never omitted:
  `FPS 60 ~58 ↓58` / `5.9ms • توان 169 • سقف 60 • v1479`
  (سقف shows — only until measured). 90-frame empty rAF probe measures true
  vsync ceiling once at low FPS; no invisible game renders, no fake number.
  توان is headroom only; visible FPS capped by panel refresh (60 on Eron's).
- Proper circular minimap top-right always (`display:block`, hudMini size);
  quick 2x2 grid neatly beside it; orbs top-centre; badge top-left;
  joystick bottom-left with interact pill above; quest/party/feed left
  column below badge; centre free.
- Exact skill cluster: grid step 1.18u, slot 1.02u
  (potion/Q/W, food/E/R, roll/auto), manual golden-sword attack 1.35u at
  thumb corner, mount neat left of bottom row, duplicate #pot hidden.
  Every slot extent inside viewport with 10px margin.
- NPC labels compact 11 CSS px, plate padding .55, height 1.28.
- Frame-work cuts toward <=3.3ms (phone was 5.9ms/توان169, target 300-500
  equivalent): DOM gate 5Hz in frame (MutationObserver still instant),
  label cam.z instead of per-label getTransform, dust in-place compaction.
  Honest: phone ms after this stage is unmeasured until Eron's screenshot;
  do not claim <=3.3ms yet.

## Proof (repo, not live/phone)
- tests/hud-badge-v1479.test.mjs PASS: executes real badge formatter
  (60/58/58/5.9/60 and low-FPS dash-ceiling cases); layout model at
  915x412, 915x342, 844x390, 740x360, 412x915, 360x740, 1920x1080:
  every HUD rect + every slot inside viewport with >=4px margin, pairwise
  zero overlap, centre free, minimap top-right, manual largest.
- tests/hud-responsive-v1473 + fps-deep-v1478 PASS. Syntax main+HUD ok.
- No SQL, Eron untouched/not signed out, item1 body/entry/save preserved,
  v1475-v1478 performance fixes preserved, no quality/detail deletion.

## Owed
Parent live-check exact v1479 (badge two lines visible, minimap top-right,
cluster inside, labels compact, movement/FPS samples) + Eron phone
fullscreen screenshot with badge ms/توان/سقف. Item2 unticked until then.
