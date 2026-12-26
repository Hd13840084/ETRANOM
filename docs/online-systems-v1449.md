# v1449 item10 online systems: account-isolated instant panels
Root: v1431 instant-panel cache keyed only by system, so after an
account switch the previous account's market/mail HTML could paint
instantly for the new account; a slow refresh could also cache a
newer panel's HTML under the wrong system. First open waited blank
on the RPC.
Fix: cache keyed by account id, cleared on account change, refresh
cached only while same account + panel sequence current, first open
paints instant Persian loading skeleton then refreshes in place.
Systems preserved: auth, presence, friends, party, guild, market,
auction, trade, PvP echo, leaderboard, mail, mounts (v1431 panels).
Instant save/purchase paths untouched (saveCloudNow timing exposed;
v1431 save 396-434ms, reload 322ms coins preserved). Area loading
gate max 1.2s whole-plate preserved. No SQL, no FPS work, Eron
untouched/not signed out.
Proof: tests/online-systems-v1449.test.mjs executes the real module:
first-open skeleton, account-keyed cache, instant cached reopen,
account switch paints skeleton never previous account HTML. PASS.
Disposable direct Supabase: signup 200 in 1570ms user+session,
login 200 in 1287ms session. Honest limit: jsdom UI harness panel/
purchase/save proof not rerun this stage (v1448 harness connection
failed); live parent check + real-phone proof owed. Sky north
21:30-21:45 Tehran disposable scroll only if isolation proven,
never sign Eron out.
