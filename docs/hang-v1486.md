# v1486 after-seconds hang priority (2026-12-27 Tehran)

Eron 02:02 «بازی گیر میکنه بعد از چند ثانیه» on v1484-era build.
Priority over chain. Report separately. No tick, badge never faked,
no detail deleted, Eron untouched.

## Profile (disposable, 120s, movement + 3 modes)
jsdom real Supabase, gunner disposable: badge FPS 61-62 sustained all
120s, DOM stable 378-380, hero moving every sample, modes
portrait/landbar/landfull/portrait switching live, frame-work ms rose
0.1 -> 1.6-2.7 as modules finished loading then stable, heap GC drop
2586MB -> 88MB (harness). No JS/DOM/timer accumulation found.
Conclusion: phone hang is raster/composite/image-decode pressure after
entry (modules + plates + NPC/world sprites warming), while adaptation
reacted too late: perf-low only under FPS20, backing step only at
EMA<34, severe window f<18. By then the phone is already collapsed.

## Fixes
- perf-low (filters/shadows/text-shadow off) enters at FPS<26, exits
  >36 hysteresis (was <20 / >28).
- Backing scale steps down at EMA<40 (was <34), severe window f<24
  and EMA<34 (was f<18 / EMA<28). Clarity return unchanged sustained.
- Iconize MutationObserver skips badge/toast/interact text churn
  (2Hz badge + label updates no longer queue DOM walks).
- Full save while moving 2s -> 5s; exact position flush 250ms and
  instant local save unchanged, permanence unchanged.
- Test hang-v1486 PASS. Sustained in-game check after push below in
  checkpoint. Phone sustained proof still owed from Eron screenshot;
  item2 NOT ticked.
