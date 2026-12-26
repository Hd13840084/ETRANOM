# v1382 — live v1381 faults root fixes (2026-12-26)

Live v1381 (Ren market, observation + short walk): hero whole/opaque,
single label, FPS 64–68 avg68, bottom strip clean, no English on
buttons, most tofu gone. Still faulty: thin diagonal second barrel
under rifle, trigger/finger unreadable, ring centre below feet and
detached after move, faint second empty ring on entrance steps,
small tofu on 3 skill icons, dark vertical side strips, walk still
sliding, Ren shadow detached, Darya on arch/door edge, hero
body/shoulders narrower than Ren/Darya, label centre right of head.

## Roots and fixes

- Diagonal sliver: the unified sheet rifle is diagonal; v1380 erase
  polygon missed receiver + lower barrel, so it showed under the
  horizontal rifle overlay. v1382 erases receiver+barrel below the
  horizontal rifle (two polygons, grip hand and support fingers
  spared; simulated on the sheet before applying). Rifle reseated:
  receiver on grip hand, support fingers under fore-end, follows arm
  swing; trigger guard ellipse + finger line drawn readable.
- Width/label: crop body is only ~200/468 of crop width, so 1.18W
  read narrow. 1.38W (visible body ~69px at H112); dx0=-dw*.374 puts
  head axis (crop .374) exactly on hero.x, label centred.
- Ring: centre seated 2px up on soles (cy=hero.y-2, ry6), contact
  shadow same centre, idle bob=0 so soles never sink below ring.
  World exit ring deleted entirely; interact button is sole exit
  sign, hero ring is the only ring.
- Tofu: small boxes were the lock badge Persian digits on locked
  skills. Badge is now an empty designed gold dot (zero glyphs);
  cooldown digits Latin in Tahoma.
- Side strips: interior margins were solid #3a2a1c fills. Margins
  are now stretched plate-edge blits (scene colour), 4 cheap draws,
  no full-viewBox fill (FPS guard kept).
- Walk: was whole-lower-body shear = sliding. Now upper
  counter-sways and each leg half swings opposite with lift
  (legSwing 6.5), centre overlap hides seam. NPC walk same.
- Ren shadow: NPC bbox bottom is coat tail, soles higher, so shadow
  sat below feet. Sole row measured once per cell (central columns),
  body shifted so soles land on ground point; shadow at soles.
- Darya: guest [.46,.90], route ±24px, centre-south open floor.

## Verification

- tests/v1382-live-faults.test.mjs PASS: real hero draw path
  (browser-faithful drawImage arity), body width/head axis, trigger
  guard + finger drawn, leg halves swing opposite between phases,
  erased body cached once, ring centre on soles, exit ring absent,
  edge-stretch margins, empty lock dot, NPC sole/walk present.
- Changed JS + 11 inline scripts syntax OK.
- No SQL. Eron hero and v1305 checker changes untouched.
- Honest limits: live v1382 proof owed by parent (strict view/short
  walk); walk is unified-sprite leg-half deformation, not painted
  limb frames; diagonal erase polygons measured on human row,
  other race rows relative.
