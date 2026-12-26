# Disposable UI auth proof v1373 — isolated harness passed, real-browser proof still owed

Isolation: fresh headless Chromium profile was blocked by the environment
WebGL-domain policy (`Hatch WebGL domain policy is required for browser
startup`), so the live v1372 page was driven in an isolated jsdom UI harness
(fresh localStorage, 412x915 portrait, real network to the live site and
Supabase, canvas stubbed). Eron/Eron2 were never signed out or touched; the
harness had no Eron session. Limit: this is automated UI-harness proof, not
a real phone/browser proof; rendering/FPS numbers from the harness are not
live FPS proof.

Disposable account: `etranom.disposable1373.71965104@example.com`
Heroes: `Test13735104`, recreated `Again1373104`. Password not recorded.

| UI step (real clicks/typing) | Result | Elapsed |
| --- | --- | ---: |
| Signup | creation screen (race/class/customization) opened | 2012 ms |
| Logout (creation screen button) | auth form, «خارج شدی؛ برای ورود دوباره ایمیل و رمز عبور را وارد کن.» | 6 ms |
| Wrong password login | exact Persian error «ایمیل یا رمز عبور نادرست است.», stayed on form | 756 ms |
| Correct login | creation screen opened | 1508 ms |
| Race/class/customization picks + create hero | entered game as Test13735104 | create 505 ms |
| Reload (fresh page, seeded session) | back in game as Test13735104, no login form | immediate |
| Fresh start: confirm 1 panel | «حذف قهرمان و شروع تازه» + login account kept stated | — |
| Fresh start: confirm 2 panel | «تأیید نهایی» + «همین حالا حذف کن» | — |
| Fresh start executed | creation screen, «قهرمان قبلی حذف شد؛ حساب ورودت ماند. نژاد، بعد کلاس و سپس شخصی‌سازی را انتخاب کن.» | 1002 ms after final click |
| Server rows after delete | checked wrong table names (`profiles`/`saves` 404); correct table is `player_profiles` — empty-row check still owed | — |
| Recreate hero (race/class picks) | entered game as Again1373104 | 1111 ms total |
| Reload again | back in game, online toast for Again1373104 | immediate |

Honest limits: race grid rendered 0 children and customization panel was
empty in the harness (deferred module/canvas limits), so race/customization
selection clicks were not truly exercised; class grid had 10 entries.
Server-empty verification with the correct `player_profiles` table and a
real-browser/phone run remain owed. No SQL was rerun, no settings changed,
checker changes untouched.
