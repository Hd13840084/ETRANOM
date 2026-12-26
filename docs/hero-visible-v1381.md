# v1381 live v1380 invisible-hero regression — roots and fixes

Live v1380: hero sprite AND name label completely invisible (only yellow
ring moved), FPS 22 -> 35-48 never reaching v1379's 60-74, tofu boxes
still under skill icons, "SYS" on bag icon, right-edge icons clipped,
dark side strips, Ren shadow detached, Darya on arch/crate edge,
minimap tags clustered on player marker.

Roots found in the actual code paths:
1. INVISIBLE HERO (blocking): `gunnerBody1380` called
   `g.drawImage(im,src[0],src[1],src[2],src[3],0,0)` — 7 arguments.
   Canvas drawImage accepts only 3/5/9; browsers throw TypeError.
   It threw every frame before body and label were drawn; the ring
   (separate draw) stayed visible. The v1380 test was string-matching
   only, so it passed. Fixed: 9-arg drawImage, whole body-builder in
   try/catch falling back to the plain sprite (visible hero beats a
   clever erase), source offset chosen from the actual body returned.
   Erased copy still cached once per race row, never per frame.
   New test executes the real draw path with a browser-faithful canvas
   stub: FAILS on v1380 code with the exact TypeError, passes v1381
   (whole-body dest rect finite, label once, ring centre = feet,
   cache built once across 5 moving frames).
2. FPS: full-viewBox backdrop fillRect every interior frame removed.
   Only margins outside plate bounds are painted (bottom strip fix
   kept, side strips now warm scene colour instead of dark bars);
   nothing painted when the plate covers the view. Only the three
   changed modules bust cache, warmup stability kept.
3. Tofu: remaining boxes were the Persian `rtLabel1266` spans
   (معجون/غذا/مرکب/حمله/خودکار) inside skill buttons in BOTH the live
   HUD render (danger) and the hydrate render (index). Removed at
   root in both; lock badge is number-only; CSS kill-switch added.
   Skill buttons = designed picture only, names stay in title.
   "SYS": ui atlas is a design sheet, "SYSTEM / NAVIGATION" label
   sits inside the bag cell. Rim mask (inset shadow) now on quick
   and potion atlas icons like rtSkills already had; qb overflow
   hidden, round clip.
4. HUD inset: quick/rtSkills right 14px -> 26px (>= icon radius:
   quick 23, skill edge 26+8=34 >= 28), minimap shifted clear.
5. Ren shadow: v1380 edited the shadow ellipse but the root was the
   whole-sprite bob (idle -1.35, walk -3.8) lifting soles off the
   ground in the live interior path `drawNpc1370`. Bob clamped to
   >= -0.6 so feet stay planted; shadow centre at soles.
   Darya guest [.40,.865] -> [.42,.895], route 80 -> 64: south-centre
   open floor, clear of crates/arch/keeper.
6. Minimap tags: iterative separation in final interiorMini — each
   tag >=52px from player marker and separated from the other tags,
   clamped inside the plan.
Kept from v1380: bottom strip clean, compact NPC plates, no
VIGAT/QWER, diagonal-barrel erase, ring at feet, stride pose.

Honest limits: live proof owed by parent on exact v1381 link (hero
visible is the gate); FPS recovery and Darya's visual floor position
unproven until live check; diagonal polygon measured on human row
only; no SQL; checker v1305 untouched; Eron's hero untouched.
