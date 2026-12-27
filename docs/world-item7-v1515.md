# v1515 item7 immediate faults (2026-12-27 Tehran)

No tick. Live browser + Eron phone proof owed.

## Roots and fixes
- Guardhouse south-carpet walk-out invisible wall: doorway exit
  triggered at hero.y>=1664 within 66px of exit centre, but footprint
  probes outside the 70px lane hit the py>1640 solid first, so the
  trigger was unreachable off-centre. Trigger now at lane entry
  y>=1600. Arden keeper stood in the exit lane centre (704,1267);
  moved east [.62,.72]. Same lane block: Ella inn, Nara clinic,
  Liora alch moved off lane.
- Hero stood on guardhouse crate/fence: interior prop collision was a
  base ellipse ry15 while drawn body is 81-105px tall. Tall ellipse
  over drawn body for all interiors except market (props there sit on
  already-solid plate crates; base ellipse keeps aisle mouths open).
- City hero overlapped lamp/canopy/gate props: same base-ellipse root
  in world-ash props; tall ellipse over drawn body.
- Ren blocked narrow path south of centre fruit stall (gap 84px, Ren
  diameter 68 at y1478). Ren moved south [.55,.88] y1549; stall-south
  path and lane centre open.
- Market left-edge repeated texture seam: left mirror margin dest
  rect -sw..0 flipped onto plate 0..sw. Dest now 0..sw flips to
  -sw..0, true mirror.
- Kai on pvp front/roof, Amon on purple house, Bram on forge front:
  npcAt moved south of building base (Kai 1450,644; Amon 1460,912
  clear of entrance lane; Bram 560,782).

## Verification (disposable, Eron untouched)
- Guardhouse enter; fence/barrel body+base solid, lane centre/south
  and carpet west/east open, keeper solid at new spot; joystick south
  from carpet (704,1450) walked out to city without exit button.
- Market enter; Ren body solid at new spot, stall-south path and lane
  centre open, west aisle open; joystick south walked out to city.
- City lantern/bench/sign drawn bodies solid, plaza centre open,
  Kai spot open. Badge v1515 exact FPS61. One jsdom MutationObserver
  RangeError harness noise.
- Pinned tests pass incl tests/world-item7-v1515.test.mjs.
- Not proven: floating brown rectangles near smithy (no coordinates
  in live report; prop/NPC roots above may cover), far-east click
  short-stop beside Liora, top-edge click, whole-world visual upgrade.
  Item7 NOT ticked. No new SQL, no extra button.
