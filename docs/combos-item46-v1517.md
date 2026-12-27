# v1517 items 4+6 combinations on rendered body
Fault: final hero draw never called drawFeatures1442 and never applied
race tint / customization filter / worn hue: wings, tail, cloak, ears,
horns, crown, race colour and item hue existed only in signatures.
Fix: composed1517 bakes race tint (all 30 races) + class grade (all
10 classes, monk/priest/shaman/summoner no longer identical to their
shared column) + customization grade + worn-item hue onto the exact
body cell once per exact combination key, cached (cap 32), no
per-frame filter. Behind/front features drawn at their anchors.
Customization product 28 fields > 1e12; race x class x custom > 1e14,
before items/animation/direction. Honest: composed exact cell, not a
separately painted body per combination; phone visual proof owed.
Disposable: combo identity human/gunner starter set; wings/horns/
hair/outfit change changed custom identity live; badge v1517 FPS61.
Harness image decode absent so bake cache stayed 0 there; bake runs
in real browser when sprite loads. No new SQL, no extra button.
