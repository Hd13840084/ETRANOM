# v1465 item1 hero clean final composite (live v1464 fault)
Live v1464: head/torso hidden crushed blue-grey mass, pixel-fragmented
armour, narrow blue column legs, flat boots, thin gun line, grip unclear.
Labels pass.

Final-composite pixel diagnosis at exact backing scale (landscape hero
H80 backing px, portrait H136): approved mature base ALONE, prescaled
192px high then downscaled, reads natural face, solid armour, thick
legs/boots, painted gun held in both hands (inspected enlarged row0
human and row2 elf). Destructive layers on top of it were:
- equipment atlas pieces (helmet/armour/gloves/boots/belt/amulet/badge/
  ring/cloak) at old 116px anchors, clipped ellipses over mature body;
- synthetic wings/tail/ears/horns/cloak/accessory + ice crystal horns;
- ice tint filter washing armour blue-grey;
- diagonal-gun erase polygons wrong per row (stock/barrel remained);
- 98x42 rifle overlay covering torso, floating stock, thin line;
- direct 468px -> 92px downscale every frame fragmenting armour;
- main early path walk bands + same erase/rifle/tint.
Row2 crop also included a red neighbour-demon sliver (width 388->362).

Fix both paths (main early/emergency + anim late): clean prescaled
whole mature sprite only, painted gun held, no overlays/tint/erase/
bands. Labels/scale unchanged. No FPS/SQL, Eron untouched/not signed out.
Honest: pixel sim + repo test only; parent live + Eron phone owed
before item1 tick.
