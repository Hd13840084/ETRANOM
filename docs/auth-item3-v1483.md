# v1483 item3 auth disposable proof (2026-12-27 Tehran)

Eron 01:22: continue stages without his approval until he approves each
individually later; check very thoroughly all details in-game. Item3 =
login/signup/delete/fresh-start. No tick until Eron approves.

## In-game disposable verification (jsdom, real Supabase, local server)
Fresh disposable account, empty localStorage, Eron untouched/not signed
out, no SQL by hand. One continuous run (harness authfull):
- Auth ready portrait, badge «FPS — • v1482» (stage base), note exact
  no saved session.
- UI signup click -> creation in 2533ms; races 30, classes 10.
- Create unique hero -> Ash City lv1 coins100; movement south
  (1024,1270)->(1024,1614); three HUD modes live; reload same
  hero/lv/coins/scene.
- Menu sign-out 1307ms, note «خارج شدی؛ برای ورود دوباره ایمیل و رمز
  عبور را وارد کن.»
- Wrong password 755ms, exact error «ایمیل یا رمز عبور نادرست است.»
- Right login 2752ms, same hero, scene city.
- Server rows before fresh: player_profiles=1, game_saves=1.
- Fresh-start double confirmation (menu -> resetSave -> step2 ->
  doResetSave) 3917ms, creation reopened, server rows profiles=0
  saves=0. Login account kept.
- Recreate (race 2, class 2, new unique name) entered city, rows 1/1,
  badge exact, HUD slots separate.
- Earlier jsdom UI-signup stall root was harness-side (click before
  auth-ready + missing /sb proxy stand-in), not a game fault; with
  auth-ready wait and proxy the real UI path completes.
- Honest limits: jsdom harness, not Eron real phone; phone
  signup/login/delete proof still owed for his approval. Two jsdom
  MutationObserver RangeErrors during creation/recreate innerHTML
  (iconize observer; browsers queue mutation callbacks as microtasks,
  suspected harness-only, watch live). Badge توان absurd values in
  harness (0.1ms stub canvas) are harness artifacts, not phone data.

## Change
Version bump v1483 (meta/main/module/live-faults/telegram URL) so the
auth-proofed build is the exact link; auth test added. No SQL.
