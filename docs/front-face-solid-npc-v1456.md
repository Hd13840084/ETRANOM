# v1456 front face, solid armour, readable NPCs

Live v1455: hero label close and two legs/boots separate (preserved), but
face unreadable (back/bright helmet), armour pale blue-grey ghost with
semi-transparent-looking legs, NPC labels tiny/unreadable, NPC robe to
ground with no legs/boots.

Roots: equipped helmet clip reached y=-97 covering the eyes; v1455 NPC
robe split/labels only hit the main early cell, while the actual NPC
draw path is `drawNpc1370` in danger-separate (labels 18/19, no split).

Fix: explicit front face plate (customization skin) + hair crown before
eyes/brows/lips; helmet crown-only clip above eyes; deeper solid
blue-grey armour bake (k=.58 pale blue, saturation 1.48, contrast
1.24, alpha 255). Danger NPC cell: centre V split from 56% height
(shorter robe, separate legs), lower contrast; enlarged same-cell head
redraw at measured head axis; solid boots with light soles; NPC labels
28 (city), 27 (sky/interior).

Proof: tests/front-face-solid-npc-v1456.test.mjs. Live appearance owed
to parent exact-link check. No FPS work, no SQL, Eron untouched.
