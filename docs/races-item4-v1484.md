# v1484 item4 races/classes/customization (2026-12-27 Tehran)

Eron 01:22 continue without approval, check thoroughly in-game; 01:50
report every stage separately. No tick until Eron approves item4.

## Fault found and fixed
Race detail on the creation gate never updated: clicking all 30 races
changed `pickedRace1257` but `raceDetail1257` always showed human
(«انسان خاکستر — مهارت نژادی: تاج انسان…»). Root: detail only rendered
in `renderCreate`, `pickRace1257` only rebuilt the customization screen.
Fix: `pickRace1257` syncs `raceDetail1257` with the picked race name and
both racial skills immediately. Danger module query bumped to v1484.

## In-game disposable verification
- Full run (v1483 base): UI signup -> creation; all 30 race cards
  clicked, 30 unique picked races (human, highelf, darkelf, dwarf, orc,
  goblin, troll, vampire, dragonkin, archdemon, angel, fairy, dryad,
  naga, kitsune, oni, minotaur, lizard, eagle, cat, rabbit, bear, wolf,
  fox, deer, mushroom, ice, shadow, star, lava); all 10 class cards
  clicked with detail (wizard/warrior/assassin/gunner/monk/paladin/
  priest/ranger/shaman/summoner, Persian + English names + explanation);
  customization 28 fields (gender, body, height, build, skin, face,
  eyes, eyeColor, hetero, brows, nose, lips, ears, horns, hair,
  hairColor, highlights, beard, mustache, scars, tattoos, markings,
  wings, tail, aura, outfit, accessories, voice); brute troll picked,
  hero created, entered Ash City, movement, three HUD modes, reload.
- Fix run (v1484): badge «FPS — • v1484»; race detail now syncs —
  human «تاج انسان», orc «اورک جنگی — خشم سبز و غرش…», troll «ترول یخی —
  بازسازی ترول…», angel «فرشته سپیده — بال نور…», lava «عنصر گدازه —
  پوست گدازه…». Harness timed out later in jsdom (customization screen
  rebuild per click is slow in jsdom); creation/entry already proven in
  the full run.
- Test `races-item4-v1484` PASS: 30 races unique, each 2 distinct
  racial skills, brute races present, dragonkin present, 28 custom
  fields, detail-sync code, customization creation-only.
- Honest limits: jsdom, not Eron phone; visual balanced-race body
  quality (human-like vs brute) needs his screenshot approval; custom
  screen per-click rebuild cost on phone unmeasured. Item4 NOT ticked.
