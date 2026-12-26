# v1438 item2 disposable auth proof (2026-12-26 Tehran)

Order followed: item1 save guard first (569218cd), then item2.
Disposable account only, portrait 412x915 jsdom harness driving the
real page UI against real Supabase; Eron/checker untouched, never
signed out, no SQL writes by hand.

One run: signup 2739ms -> creation races30/classes10 -> create
604ms, server player_profiles=1 game_saves=1, hero city level1;
menu sign-out 406ms; wrong password 605ms exact error
«ایمیل یا رمز عبور نادرست است.»; right login 606ms same hero;
menu fresh-start double confirmation (deliberate taps past the
250ms anti-double-tap guard) 2615ms, creation reopened, server
player_profiles=0 game_saves=0; recreate 603ms rows 1/1; reload
263ms same hero/scene, badge v1438, scene faults 0.

Honest limit: jsdom harness proof, not Eron's real phone/browser UI.
Real-phone signup/login/delete proof still owed; do not claim it.
