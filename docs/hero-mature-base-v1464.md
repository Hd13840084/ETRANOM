# v1464 item1 hero mature base (live v1463 fault)
Live v1463: white panda/skull mask, black eye patches, wide head/torso,
stick legs, blue feather/string armour. Labels/no fragmentation pass.
Pixel inspection: balanced ice cell (idx26) is a sheer pale female gown
with flowing hair/tails, alpha~56 — cropping/squeezing/recolouring it
cannot yield a natural armoured hero. Approved mature sheet and unified
gunner sheet have natural heads, solid plate/cloth, thick painted
legs/boots and a held rifle.
Fix: hero body = approved mature class body for every race in BOTH early
main and late anim paths. Race identity = body-family row (brute orc row,
dark demon row, elegant elf row for female / human row for male) + subtle
tint + horns/ears/wings/tail accessory + ice/lava crystal horns.
Synthetic face (eyes/brows/nose/lips/beard/mask), hair locks, head redraw
and leg strokes deleted. Gunner diagonal gun erased, horizontal rifle at
painted grip. Unified movement/labels preserved.
Pixel sim before push: portrait hero H82 W80 beside NPC paladin H82 —
natural head, solid armour, thick legs/boots, rifle held; landscape
H140 W137 same proportions. NPC crop alpha bbox 338x437 (ratio .77 incl
shield/cape) vs hero body ratio ~.52 excl rifle.
Honest: sim+repo test only; parent live + Eron phone owed before item1
tick. No FPS/SQL, Eron untouched/not signed out.
