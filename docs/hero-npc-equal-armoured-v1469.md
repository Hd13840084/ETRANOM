# v1469 item1 hero NPC-equal armoured brute gunner

Live v1468: Ren/Darya painted legs fixed, labels/no fragmentation pass;
hero clearly shorter than Ren, face small/shadow, bare green chest with
brown straps, oversized gun covering torso/upper legs, wide label.

Measured roots:
- NPC Ren: bbox-normalized H104 plus same-cell head redraw to crown
  ~110. Hero: crop H108 with transparent padding (bbox 97% of crop)
  drawn at dy=-H+.03H, crown ~105; explicit short customization
  clamped .92 gave H99.4, crown ~97 — a head shorter.
- Brute gunner sprite itself is squat, bare-chested, with a huge
  cannon; no scale fix makes it armoured or proportionate.

Fix:
- New assets/hero-gunner-brute-v1469.webp composed from approved
  pieces: orc paladin armoured body (shield/sword erased) +
  proportionate horizontal rifle at the grip hand. Solid plate
  armour, clear face, armoured thick legs/boots, no shield/bow.
- Both draw paths bbox-normalize once (alpha scan, prescale 192):
  drawn H is crown-to-sole exactly, feet on anchor.
- Hero H112 interior / 108 outdoor, customization height clamped
  .97-1.08 so short never reads a head shorter than NPCs.
- Hero label 16px landscape / 13px portrait (was 19/14).
- Pixel simulation portrait+landscape beside Ren: hero crown at/above
  Ren, armour/face/legs/gun readable, no fragmentation layers.

Honest: repo + simulation only. Live check and Eron phone screenshot
owed; item1 not ticked. No FPS work, no SQL, Eron untouched.
