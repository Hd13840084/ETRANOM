# v1457 pixel-verified scale/face/armour/NPC

Live v1456: hero label readable + boots preserved; face pale helmet-like, armour washed/transparent-looking, legs thin sticks; NPC labels tiny, robe to ground no legs/boots.

## Pixel simulation (before push, real atlas + final transform)
Final transform = DPR (backing ratio) x camera z. Interior landscape base viewW 1320; portrait 412 base 624 (z=.66).
- 1920x1080 interior v1456: z=1.455, backing floor DPR=.22 (422x238). Hero H100 = 145.5 CSS px but only 32.0 backing px; face plate 5.2 backing px; NPC label font27 world = 39.3 CSS but 8.6 backing px. That is the washed/tiny root: CSS size was fine, raster pixels were not.
- 1920x1080 v1457: DPR floor .52 (998x562). Hero 75.6 backing px, larger face 15.9, NPC label counter-scaled to exactly 20 CSS px = 10.4 backing px.
- 412x915 portrait v1456: hero 19.8 backing px, face 3.2, NPC label 17.8 CSS / 5.3 backing. v1457: hero 34.3, face 7.2, label 20 CSS / 10.4 backing.
- Ice cell (242x269, 35741 body px) armour bake mean RGB v1456 76.3/99.3/126.6 lum100.7 sat.398 -> v1457 52.2/78.7/110.2 lum80.4 sat.526, plus dark edge-outline bake.
- Hero leg stroke 2.6 -> 6.4 world units (W=58 cap), notch narrower. NPC robe hem cut at 80% height: leg/boot band 20.8 world units at H104, sides cleared, only thick dark leg columns + bigger boots below hem.

## Fix
- Backing readability floor DPR .52 (start .55 large, budget keeps >=~.52); no FPS tuning, Eron stopped FPS work.
- Body labels counter-scaled in label() from actual transform to screen-constant 20 CSS px; hero screen plate unchanged/readable.
- Face plane larger (W*.27 x H*.105), skin contrast stroke, white+dark high-contrast eyes, hair crown wider.
- Armour much deeper saturation/contrast + dark silhouette outline, alpha 255.
- Hero/NPC legs thicker solid, boots bigger; NPC robe visibly ends at 80% above boots.

Test tests/pixel-scale-face-npc-v1457.test.mjs PASS. Honest: simulation/test is not live proof; parent live check owed. No SQL, Eron untouched/not signed out.
