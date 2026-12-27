# v1509 — market gate steps movement

Live v1508 fault (2026-12-27 10:28–10:39 Tehran, exact link, Eron's
saved hero only walked): on the market gate steps joystick
left/right/down produced no movement, only up worked; leaving the
market required the «خروج از بازار رن» button, walking down off the
steps did nothing.

## Root causes (disposable harness proof, fresh accounts)

Three collision layers disagreed at the market doorway:

1. `ensureOpen862` (city-interiors-v848) is a spawn-relocation helper,
   but it ran on every interior draw and pushed the walking hero
   south whenever the centre entered `solid862` — Ren's r52 column
   directly north of the landing (704,1560), the gate pillars
   east/west, and the crate margin. Joystick north from the landing
   oscillated 1531↔1545 (dist 15), east/west slid south (dist 66/121),
   and click-north inside the market wedged 25s at the same band,
   although movement collision (`solidAt`) itself was open there.
2. Interior movement collision (portrait-body-hud-v1440) used the
   generic INDOOR keeper/guest spots (market [980,1320]/[520,1320],
   r34) — invisible walls — while drawn Ren (704,1478) and Darya
   (648,1584) had no movement body at all. Ren also stood exactly in
   the landing/exit lane.
3. City side: the crates prop at (1330,1420) sealed joystick west
   (dist 36) and north (dist 14) from the market exit steps
   (1383,1447). And there was no walk-through doorway at all: entry
   and exit were button-only.

## Fix

- `ensureOpen862` relocates only on entry (`entered862` check);
  walking is never teleported/pushed by it. Saved-position overlap
  still relocates on the first draw after entry/reload.
- Interior `solidAt` uses the measured drawn keeper/guest positions
  (`__cityInteriors862.layout/guestPos`, r34) for city interiors;
  settlements keep their indoorSize bodies.
- Ren keeper [.50,.84]→[.55,.84], Darya guest [.46,.90]→[.42,.90]:
  both clear of the landing/exit lane, still on open floor.
- Crates prop (1330,1420)→(1640,1440), east of the market stall
  counter, off the steps.
- Walk-through doorway in `moveHero`: walking south into the
  interior exit lane (y≥1664, |x−exitX|<66) starts the exit
  animation; walking north into an entrance steps zone
  (|x−entranceX|<64, entranceY−84<y<entranceY+52) starts entry.
  Buttons remain. Click routes passing a doorway are not hijacked:
  click entry/exit only when the click target itself is in the
  doorway/exit lane (a click-west route auto-entering a side building
  was caught in disposable proof and gated).
- Version v1508→v1509 (BUILD, meta, cache-busts incl.
  city-interiors-v848, telegram link, bumped tests), regression test
  `tests/movement-v1509.test.mjs`. No new SQL, no extra button.

## Disposable proof (fresh account, Eron untouched)

City market steps (1383,1447): joystick E dist200, W dist138,
S dist289, N walks into the market (scene `in`). Click S/W/E arrive
(2s/4s/3s), click on the entrance enters.
Interior landing (704,1560): joystick N dist430, E dist610,
W dist433, NE dist708, NW dist730. Click north (704,420) arrives
10s, click west/east aisles 6s, click back to exit 9s (before fix:
click-north wedged 25s). Joystick south walks out to Ash City, then
joystick north from the steps walks back in. Badge v1509, no ⟳
(final verify run). One jsdom RangeError harness noise, as before.

Honest states: repo pushed + remote HEAD verified; Supabase no new
SQL; live deployment NOT verified by builder (parent browser check
owed); Eron phone proof owed; NOT ticked (item 1 ticked only).

Secondary live notes not fixed this stage: one far-east click
stopped beside NPC «لیورا» short of target (second click completed),
a click near the top screen edge on the north road produced no
movement; visual-only floating brown rectangles near the smithy,
NPC «کای» on a purple roof, hero overlapping rock/arch at «سنا» gate.
