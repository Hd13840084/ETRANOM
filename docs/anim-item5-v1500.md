# v1500 item5 recovery/trail (2026-12-27 Tehran)
Faults: skill recovery kept anticipation lean/lunge/raise then snapped upright after +320ms; per-skill trail/arc computed in v1494 but never drawn.
Fix: recovery easeOut on lean/lunge/raise/weaponAngle/glow to neutral by p=1; trail strokes (own count/arc per skill) drawn behind weapon/ring/heal; walk frame identity __walkFrame1500 (120 quantized frames, leg/arm swing, bob, face) whole-body, never bands/fragmentation.
Honest: still deformation of exact cell, NOT separately painted sprite frames per race/class/custom/item/direction combo. Phone approval owed, NOT ticked.
