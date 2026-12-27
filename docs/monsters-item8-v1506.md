# v1506 item8 monster names truly 460/460 (2026-12-27 Tehran)
Root cause: v1497 fixed the base livingMonsterDef layer, but the older
v313 wrapper (monster-distinct-unified-v313.js, loaded after) overwrites
slot 4-7 names from its own extraNames table, which itself held 7
duplicated names = 451/460 distinct live. Two extras also collided with
base MONSTERS_ALL names (خفاش بلوربال, جادوگر خاکستر ابدی).
Fix: renamed only the 9 extra occurrences, region-flavoured
(دیو گدازه کوچک، شب‌پره آتشفشان، شب‌پره شکاف، اسب گدازه‌ای، خفاش بلورقله،
خفاش هاگ‌بال، غول قارچی یخی، قورباغه آتشفشانی، جادوگر تاج خاکستر);
base/source names untouched. Drop names already 460/460 in same layer,
untouched, so saved loot keys stay valid; monster names are derived,
never stored, no migration/SQL. v313 module cache-bust ?v=1378 -> 1506
so the renamed table actually loads.
Proof: node audit through real load order (monsters-all -> living ->
v313) 460 types, 460 distinct names, 460 distinct drops, 50 miniboss,
10 boss; tests/monsters-item8-v1506.test.mjs PASS plus v1489/v1497/
v1503/sky-v1505 tests PASS. Disposable in-game (jsdom harness,
fresh account): badge v1506 no mark, ROSTER {n:460,names:460,drops:460,
mini:50,boss:10}, miniboss kill coins 100->493 loot+shard. One
'Maximum call stack size exceeded' console error seen in harness,
not traced this stage. Honest: 460 separately painted bodies NOT
proven, phone proof owed, item8 NOT ticked.
