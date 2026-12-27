# v1565 Ash City in Godot, separate living entities (2026-12-27 Tehran)
Eron approved the marked-fix design and ordered: build it in Godot exactly,
not a picture; every detail separate, living, exact and superb.
- City is built entity by entity in godot/scripts/ash_city.gd: 11 distinct
  buildings (guild, pvp, stable, smith, inn, alch, clinic, ench, temple,
  guard, market), each its own sprite piece cut from the approved design,
  own place/depth/contact shadow/exact collision with the front-door lane
  open; the four Eron marked (alch, inn, market, stable) are bigger with a
  clear front door whose two leaves open as the hero approaches and close
  behind him. The white-marked part does not return.
- Only the land is bigger (circular wall rx2150 ry1480); buildings, wall,
  roads, bridges and trees keep their size except the four marked.
- Circular tall wall all around the city with turrets and waving flags;
  roofed gates exactly in the wall (N outside, S grainfield, W rootwood,
  E ironhollow), road runs out through each opening. Ground roads are
  continuous to every front door, plaza ring, bridges over the river.
- Everything except buildings moves: flowers/grass/trees sway in wind,
  lamp flames flicker, fountain spray, river sparkle flows, chimney smoke,
  petals drift, flags wave, NPCs walk/bob/turn beside their own building.
- Connected inside the previous game: login/signup exactly as before;
  after entry, in Ash City the Godot city shows (assets/godot-city-entry-
  v1565.js); gate/door travel continues in the same game/account/hero/
  server save; returning to Ash City shows it again. No extra button.
- 10 review rounds: tests/godot-city-v1565.test.mjs PASS; Godot AUDIT
  buildings=11 doors=11 npcs=11 sway=572 glows=72 petals=126 sparkles=70
  flags=22 gates=4; MOVE_TEST dist=430 in 1s; screenshots inspected and
  faults fixed (ground gaps, glow slabs, door slabs, hero scale, flat
  roads, thin wall, blue river). Disposable harness verify1565 PASS:
  signup/create/enter scene city badge v1565, Godot frame shown in city
  and hidden inside market, joystick displacement, errors []. Eron
  untouched, no new SQL, NOT ticked. Live exact-link + Eron phone owed.
