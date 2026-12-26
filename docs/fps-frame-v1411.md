# v1411 FPS final frame
Live v1410: cold auto-entry immediate, reload auto immediate, Eron lvl3 Ren, body/HUD complete, FPS 15-21 avg20 worst10-16.
Profile: main alone previously FPS67; after entry loader executed 248 modules (~4.5MB) in 3ms slices + fetch pool6 + plate warming, competing with final frame.
Fix: loader waits 2.5s after entry, fetch pool3, max1.2ms work then two painted frames, extra50ms pause while FPS<45; warming delayed6s. Entry path unchanged. __frameCost1411 records scene/sim/total/gap/loader executed/max slice.
Balanced races pending Eron approval, not applied. No SQL, Eron/checker untouched.
