# v1450 sky north ascent + Telegram prep (2026-12-26 ~21:30 Tehran)
No FPS work, no SQL, Eron untouched/not signed out.

## Item 11 sky north 21:30-21:45 Tehran — disposable isolated proof PASS
Isolation proven: fresh jsdom localStorage (0 keys, no Eron session),
disposable account created direct via Supabase signup 200 + session,
only that disposable session seeded (2 keys). UI signup click in
harness failed connection (same as v1448); direct signup + seeded
session entered the game, hero created.
- Orbit before window: cycle27 side west inactive, remain ~46s.
- Grant 1 scroll to disposable only; negative control outside
  window: scroll NOT consumed (1), scene city.
- Window opened cycle28 side north(0) active remain ~897s.
- useSkyScroll1237: ascent 1291ms, scene sky, scrolls 1->0,
  returnSide 0 (north), visits 1, hero (1024,1560),
  sky region1 area1 (Sky City), sky interior fn present.
- skyReturn1233: return 1406ms, scene outside beside north
  circle hero (10240,790) = circle (10240,640)+150, scrolls 0.
Honest limits: harness (jsdom, canvas stubbed), not real
browser/phone; Sky City traversal/bosses/full 6x4 walk and
reload-in-sky persistence still owed live/disposable visual.
Next windows: east 23:00-23:15, south 2026-12-27 00:30-00:45
Tehran, disposable scroll only, never sign Eron out.

## Item 12 Telegram bot — code ready, NOT live
- functions/telegram.js webhook hardened (v1385): configured
  only with token AND secret; POST fail-closed 503 without;
  wrong secret 401; /start /help /play answer Mini App button,
  same game account/save inside.
- Mini App default URL was stale v1436; updated to v1450.
- Live check GET https://etranom.pages.dev/telegram ->
  {ok:true, configured:false, commands:[/start,/help,/play]}.
  Bot is NOT live; do not claim otherwise.
Remaining exact steps (Eron/secure only, token never in
chat/repo/logs):
1. In Telegram @BotFather: /newbot, choose name + username
   ending in bot; BotFather returns the token.
2. In Cloudflare Pages project etranom -> Settings ->
   Environment variables (Production, encrypted/secret):
   TELEGRAM_BOT_TOKEN = token from BotFather;
   TELEGRAM_WEBHOOK_SECRET = a long random secret Eron picks;
   optional TELEGRAM_GAME_URL override.
3. Redeploy (push already triggers) so functions see secrets.
4. Register webhook once (token only in that secure request,
   never pasted in chat): POST
   https://api.telegram.org/bot<TOKEN>/setWebhook with
   url=https://etranom.pages.dev/telegram and
   secret_token=<TELEGRAM_WEBHOOK_SECRET>.
5. Verify GET /telegram configured:true, then /start in the
   bot chat, tap Mini App, sign in with same game account.
Test tests/sky-telegram-v1450.test.mjs PASS.
