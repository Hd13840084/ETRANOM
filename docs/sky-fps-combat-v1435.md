# v1435 sky pill visibility + adaptive FPS + combat proof
Live v1434 west window indoors: sky pill not seen (fixed
top:118 right:8 under quick/minimap cluster, z60). Fix: pill
anchored to live #mini rect below minimap, clamped, z999,
visibility/opacity forced, re-appended to body each 1s tick.
FPS pace adaptive: FPS<20 paint 12.5Hz, <35 20Hz, else 30Hz;
input/sim every rAF, movement/action force paint.
Disposable harness portrait: signup1.8s create0.6s, pill block
«جزیرهٔ غرب • ۵ دقیقه» z999, mob کلاغ خاکستر count8,
foesImmediate1 target true foeHp122, cast Q «گلوله آتش»
castState true skillAnim set, foeHp 122->84, faults0,
badge FPS61 ~57 harness. Earlier foes0 root: idle leash
(hero.lastInput stale in harness) marked foe dead full HP;
real input refreshes it. No SQL, Eron/checker untouched,
never signed out. Telegram v1435, bot not live.
