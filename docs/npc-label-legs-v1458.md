# v1458 NPC labels + left NPC legs

Live v1457: hero face/armour/thick legs/label/HUD passed. NPC labels still
tiny/unreadable; left NPC robe/legs unclear beside arch.

## Root (actual final NPC label path)
Interior keeper/guest plates are NOT drawn by main label() (v1457
counter-scale never reached them): city-interiors-v848 draws them directly
at font 800 11px world units, plate 22 high. Pixel simulation (DPR floor
.52): landscape interior z=1.455 -> 16 CSS px, 8.3 backing px; portrait
z=.66 -> 7.3 CSS, 3.8 backing. Hero plate is 21 CSS / 10.9 backing, hence
readable while NPC plates were not. Settlement body plates went through
map-root flushLabels with cap19/floor14 (14 CSS portrait).

## Fix
- Direct keeper/guest plate counter-scaled from camera z to exactly
  20 CSS px (10.4 backing px) at any camera; plate/width scale with font.
- flushLabels: noStack body plates screen-constant 20 CSS px; signs keep
  previous capped sizing. Hero plate untouched.
- NPC robe hem cut 80% -> 76% height, leg columns wider (.05-.34 of body
  width) and darker, leg strokes W*.10 -> W*.13 from -H*.24, boots
  W*.24/H*.060 with brighter thicker light soles. Leg band at H104 is
  25 world units = 36 CSS px landscape.

Test tests/npc-label-legs-v1458.test.mjs PASS with pixel simulation.
Honest: simulation/test is not live proof; parent live check owed.
No FPS work, no SQL, Eron untouched/not signed out.
