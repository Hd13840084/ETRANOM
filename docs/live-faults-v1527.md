# v1527 live v1525 faults

- First frame: entry gate stays up until first complete plate+hero frame (`__completeFrame1527`), bounded 2.5s escape onto explicit loading frame; loading frames no longer count as painted scene. Loader pauses only on severe gap >80ms and uses 6ms slices until complete frame, so first seconds are not 6% duty cycle.
- FPS badge honesty: instant/avg/worst from one 5s rAF ring in main; no 10s window, no avg cap 120, no p10 relabelled worst. Capacity (`توان پردازش`) computed from displayed JS ms; gap shown as `js+gap ms` so FPS + capacity + ceiling reconcile. Ceiling re-probed on fullscreen/orientation change. Single totalMs owner (outermost wrapper incl. label flush).
- Orbs: oval جان/انرژی/استقامت with label + readable value inside, no tiny crowding icon.
- Skills: gunner exact painted frames — شلیک دقیق red-laser col3, رگبار باروت bullets/impact col4, گلوله اژدها explosion col8 (then pistol/dragon frames); motif badge removed, exact picture fills button.
- Buttons: food bread, potion red flask + count, mount horse head + سوار/پیاده, auto crossed-swords + خودکار روشن/خاموش (manual keeps single golden sword); active outline readable.
- No new SQL. No tick. Live exact-link + Eron phone proof owed; harness is not phone proof.
