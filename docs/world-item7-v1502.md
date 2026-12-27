# v1502 item7 settlement interior prop collision restored (2026-12-27 Tehran)
Fault found by disposable harness audit of all 16 settlement interiors:
every drawn interior prop (32 crates/barrels/benches/planters/fences/
lanterns/signs from v1430) was walk-through — solidAt(prop centre)
false for 32/32. Root: portrait-body-hud-v1440 interior solidAt branch
returned false without calling prevSolid, killing the v1430 prop
collision layer beneath it (it replaced the old wide counter rect
808px and keeper/guest r68 invisible walls, but also every real prop).
Fix: final interior layer restores ONLY the v1430 separate drawn props
with the same exact ellipse (rx=w*.42+14, ry=26); counter ellipse,
keeper/guest r34, exit corridor and side gaps unchanged, old
invisible walls not revived. No SQL, no new button/design.
Disposable in-game (fresh account, Eron untouched): badge exact v1502
no mark, FPS61; props solid 32/32, open beside 32/32, open south
32/32; exit open, counter centre solid, both counter gaps open,
keeper solid with side at +50 open, floor open; real ArrowUp walk
into grain-mill crates slid tangentially around the body and stopped
south-east of it (504,1520 vs prop 430,1510), never through centre.
jsdom mutation stack error seen once (harness env, also on v1501).
Honest: collision function + one walk proven in harness; whole-world
visual upgrade / exact collision everywhere and phone approval still
owed. Item7 NOT ticked.
