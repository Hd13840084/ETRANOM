# v1467 item1 early NPC path painted legs + hero height

Live v1466: Ren/Darya still flat navy shins + paddle boots, hero
still shorter than NPCs. Root: two NPC paths exist. v1466 fixed the
danger-module path, but the interior on screen was drawn by the early
path in main.js (__drawInteriorNpcEarly1400), which still had the
v1455 centre V-split/lightening, walking split leg halves + centre
strip, and boot ellipses with light sole arcs.

Fix: early path now draws one unified painted cell (bob while
walking), painted legs/boots untouched, head redraw kept.

Hero: figure occupies ~91% of its gun-crop height vs ~97% for NPC
cells, so equal H read shorter live. Hero H 104 outdoor / 108
interior on all paths; label offsets +6 so plates clear the crown.

No FPS, no SQL, Eron untouched/not signed out. Live + phone owed
before item1 tick.
