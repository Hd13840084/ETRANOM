# v1566 Integrated Ash City, natural roads, exact doors/water (2026-12-27 Tehran)
Eron faults on v1565: city looked like separate pictures, roads wrong,
door fake, water wrong; live: empty green first frame, joystick barely
moved, minimap building count unreadable.
- One seamless world-space purple-meadow ground (no tile seams), feather-
  blended building/nature pieces, cobble aprons + foreground flowers so
  buildings grow from the ground; shared light/shadow/colour grade.
- Roads: Catmull-Rom curves, layered earth shoulder + moss edge + fine
  cobblestone texture + worn centre, grass tufts overlapping edges;
  continuous to every exact door, gates and bridges. Plaza textured disc.
- Doors: fake polygon door deleted. Each entrance/frame/hinges/handles/
  steps and both leaves are cut exactly from that building's approved
  design piece (godot/assets/city1592/doors/*), hinged at the real outer
  edges, smooth ease open/close revealing warm interior.
- Water: deep-blue design palette, waves, foam, reflection sparkle and
  downstream flow; layered wet/stone/moss banks, bank stones and plants;
  fountain is the exact design piece with living spray.
- First frame: Godot city preloads hidden, parent shows a loading cover
  only until Godot posts etranom-godot-ready; never empty green.
- Joystick always visible bottom-left, touch + mouse drag, 6px deadzone,
  speed 520 (MOVE_TEST dist 527 in 1s).
- Minimap top-right: wall/river/roads/gates, 11 numbered distinct
  building markers, hero marker, legible "۱۱ ساختمان" title.
- 11 buildings, circular wall + roofed gates, living city, login/signup
  and same account/hero/server save unchanged. No new SQL, NOT ticked.
