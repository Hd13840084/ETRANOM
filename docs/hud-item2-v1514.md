# v1514 item2 live v1513 faults fix (2026-12-27 Tehran)

Eron 15:29 confirmed continuing despite the security warning. No tick;
item1 only ticked. Eron phone screenshots in all three modes owed.

## Live v1513 faults (parent browser, desktop landscape) and roots
- FPS badge box covered top half of HP/energy/stamina orbs. Root: badge
  text is two lines, but badge max-width (154/176/210px) was narrower
  than line 2, so it wrapped to a third line over the orbs (orbTop
  52/49/51). Fix: badge white-space:pre, widths 198/214/254px,
  orbTop 56/53/58, pill column shifted below orbs in every mode.
- Four skills not a clean arc, small buttons interleaved. Root: slot
  radii around attack centre were 2.75/2.68/2.56/2.38u, uneven angles.
  Fix: exact symmetric arc — Q/W/E/R radius 2.05u at 180/150/120/90
  degrees, auto/roll/mount/food/potion radius 3.05u at
  180/157.5/135/112.5/90; container 4.36u square (was 5.05x4.65).
  Circular buttons judged as circles (clip-path:circle(50%) touch),
  bounding corners may overlap, circles never do.
- Potion/food dark near-square tiles. Root: item atlas tile filled the
  whole button. Fix: artwork inset 13%, circular clip, same gold rim
  and radial body as every other button.
- Right cluster low contrast on busy background. Fix: gold rim,
  darker radial body, outer shadow, icon brightness/saturation up;
  attack thicker gold rim.
- Place/online pills thin, tiny text. Fix: 11.5px/20px line, 26px
  tall pills, column respaced; feed moved to top-centre column in
  landscape so it never collides with interact pill above joystick.
- Camera not centred on hero (hero at 1/3 width in market). Root:
  interior camera clamp pad=0 pinned camera at room edge. Fix:
  interior overscroll pad 110 world units; warm interior base fill
  covers the margin, no black band.
- Short joystick drag movement unproven live. Disposable pointer-drag
  proof below: hero moved 116 world units right in city.

## Verification (repo + disposable, not phone, not live browser)
- tests/hud-item2-v1514.test.mjs PASS: badge two-line height above
  orbs every mode, arc radii/angles exact, circles disjoint,
  potion/food round, camera pad.
- tests/hud-item2-v1513.test.mjs PASS at 412x915, 360x740, 915x342,
  844x390 bars, 915x412, 844x390 fullscreen, 1920x1080: zero overlap,
  zero clipping, centre free, attack largest right-thumb corner.
- Pinned stage test set 36/36 PASS.
- Disposable jsdom (fresh account, Eron untouched): signup, 30 races/
  10 classes, gunner entered Ash City, badge v1514 exact two lines
  FPS61, ten slots present, real joystick pointer drag moved hero
  (1024,1270)->(1140,1270), mode switch portrait->landbar->landfull->
  portrait in one session badge exact, manual/Q clicks no hang.
  jsdom harness noise: MutationObserver RangeError, pointer-capture
  NotFoundError. No layout engine: pixel rects from stylesheet
  constants + mirror model. Live-browser and Eron phone three-mode
  screenshots still owed. Item2 NOT ticked.
- No new SQL, no extra button.
