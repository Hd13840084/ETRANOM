# v1444 — body ghost regression fix + item7 items/combinations

No FPS work. Eron untouched, never signed out. No SQL.

## Urgent regression (live v1442 pale-blue semi-transparent ghost, v1441 opaque green)
Roots in v1442 design1442:
- Whole-body colour filter hue-rotate up to ~87deg with brightness up to
  ~1.17 turned the green orc body pale blue.
- Balanced sheet cells carry an alpha-56 halo; drawn over the scene it read
  as semi-transparent ghost.
- Face/hair customization features were drawn before the body and covered.

Fixes:
- Hue clamped to ±10deg, saturate/brightness/contrast near 1; race identity
  colour preserved, customization colours live in integrated features.
- Cell extraction: alpha <128 cleared, body pixels forced alpha 255
  (v1441 opaque guarantee preserved and strengthened).
- Features split: wings/tail behind body, face/hair/ears/horns/accessories
  over body.

## Item7 roots
- Gloves/bracer/boots/greaves blanket-skipped in drawEquipRaw: invisible.
- Equipped armour skipped for gunner; equipped gun never changed the
  generic precut rifle; amulet/badge/ring had no draw branch; offhand
  stripped for every non-warrior/paladin class.
- equipVisual returned stale design up to 1s after an equip change; layer
  cache key lacked race/customization.

Fixes:
- Gloves at hands, bracer at forearms, boots at feet, greaves at shins,
  armour clipped inside torso for every class incl. gunner, helmet on head,
  cloak behind shoulders, weapon in hand, shield only warrior/paladin,
  offhand charm/dagger at left hand for other classes, amulet gem + badge
  on chest, ring at hand. Gunner: no shield/bow ever, bullet only.
- Equipped gun changes rifle design (length 54-64, grade, glow accent),
  still one horizontal rifle.
- Combination identity `__heroItemDesign1444` = race|class|customization|
  equipped items|direction|animation frame; equip cache key includes
  race+customization; equip change applies immediately.
- Non-equippable use: potion drink and sky scroll get exact in-hand design
  animation (flask/scroll + sparkle) via hero.useAnim1444.

## Proof
- `tests/items-body-v1444.test.mjs` PASS executing real anim module:
  extreme customization hue clamped to 10, brightness 1.008, item design
  differs across race/class/customization/item/direction/frame, gun design
  differs per equipped gun.
- Disposable sampling executing real equipVisual1257+drawEquipRaw1257 for
  orc/gunner, ice/wizard, dragonkin/warrior, wolf/ranger, angel/priest with
  full equipped set: armour/boots/gloves/greaves/bracer/helmet/cloak pieces
  drawn, gunner offhand stripped, equip change immediate. PASS.

Honest limits: pieces are exact atlas pieces composed at body anchors on the
approved race cell, not a separately painted body for every combination;
harness does not decode webp, so pixel appearance and parent live check of
exact v1444 (body opaque/stable 45-60s + equipped design) are owed.
Sky north 21:30-21:45 Tehran disposable scroll only if isolation proven,
never sign Eron out.
