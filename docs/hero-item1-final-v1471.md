# v1471 item1 final
Live v1470: height/gun/no-fragment pass; bare forearms/thighs/feet, wide label on head, crate/column/arch clip.
Diagnosis: v1470 sprite pixels are full plate (224x273, closed sabatons); bare body was the OLD gunner crop drawn in both paths while the full-plate sprite was still loading (brute-use false fell through to crops[row]).
Fix: new asset URL hero-gunner-brute-v1471.webp (cache-proof), both paths refuse old crop for brute gunner until exact sprite lands (preload + cb retry), label 11/13px padding .35 anchor 128/124 above crown, footprint probes ±34, arch pillars ±46 from y1540, prop ellipse +26/+14.
Pixel sim: portrait body W72 label~68, landscape W115 label~81, label bottom 7 world above max crown.
Disposable collision proof in test: stops south of centre crate/prop, arch pillar solid, exit lane open.
No FPS/SQL, Eron untouched/not signed out. Live + phone owed; Eron said item1 good.
