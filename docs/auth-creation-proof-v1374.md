# Creation UI + disposable proof v1374

Root found: race/customization data lives in danger module 141 of 242
sequential modules; creation opened before it arrived, base renderCreate
filled only classes, and the module wrapper waited for createGate class
`on` while the gate opens with `show`, so grids stayed empty. Fix: base
renderCreate renders all 30 races + customization entry immediately,
module arrival refills rich grids; customization queue extended.
Second root: fresh-start double-tap guard window 0 fell back to 700 ms
(`win||700`), swallowing deliberate confirm taps; now explicit 250 ms.
Third root: fresh hero `sky1233=null` broke frame in solidAt q4/q5/q6;
guarded.

Scale measured: interior NPC alpha-bbox height exactly 104 world px;
hero final draw was 96 crop x 0.979 body fraction = 94 px (10% shorter).
Now interior hero 112 crop = ~110 px body, outdoor 104 vs NPC 96.
Ring centre seated at feet (y+1, ry9), black shadow shrunk/softened,
Ren/Darya label centre 122 above feet (18 above 104 head).
Minimap: interior plan labelled keeper/guest/exit, ringed player marker
every scene, fallback wrapper paints interior plan+marker (was green
crossed lines, no interior marker), low-FPS redraw 62.5 s -> 4 s.

Disposable isolated jsdom UI harness (fresh localStorage, 412x915,
local v1374 page, real Supabase network, canvas stubbed; Eron/Eron2
never signed out/touched). Timings recorded in the run log below after
the final run completes. Real phone/browser proof still owed; harness
FPS is not live FPS proof.

World design: docs/world-design-approval-v1373.md briefs remain ready
for Eron approval; nothing unapproved applied.

Final run: disposable `etranom.disposable1374.73107906@example.com`,
heroes `Test13747906` / recreated `Again1374906` (password not recorded).
Signup 2281 ms with 30 races + customization entry visible immediately;
logout 757 ms; wrong password 508 ms exact «ایمیل یا رمز عبور نادرست است.»;
login 1509 ms; creation DOM races=30 classes=10 custom button present;
race pick highelf; customization panel races=30 chips=146 headings=31;
class shape changed gunner scale(1.01) scaleX(1) -> wizard scale(1.04)
scaleX(0.94); customization gender مرد->زن changed; create 1762 ms;
reload back in game; fresh-start double confirm -> creation, races=30,
server player_profiles=0 game_saves=0; recreate entered game, reload
back in game, final profile=1 saves=1. Recreate click path in harness
took longer because race pick opens the full customization panel over
the create button (confirm is the intended path).
