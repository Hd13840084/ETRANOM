# v1375 final draw root and proof state

## Exact live v1374 contradiction root
- Base `drawHero` was wrapped by map-root, danger precomposed design, and animation-combos master overlay.
- Danger gunner path called `window.__drawDetailedHero1373`, which was never defined. The intended 112px interior / 104px outdoor unified gunner was therefore a no-op in that path.
- The visible body fell through to the emergency repaint at 96px, with shadow centre at feet+3 and ring centre at feet+4. That matches live: about 10% shorter/narrower, feet on upper ring edge, black centre below.
- Minimap chain replaced base plan with the live-faults schematic, then city/outside/danger wrappers, then animation1282 fallback. Any throw or missed overlay could leave the green-cross/no-marker result.
- Settlement extras pointed to nonexistent `npc-settlement-extras-v1373.webp`; Sorin, Boran and the female mine foreman could not load their distinct bodies.
- Band deformation split unified sprites into strips; removed for hero/NPC final paths. One sprite with bob/sway/lean remains; this is not claimed as separate painted limb frames for every combination.

## v1375 changes
- `assets/final-draw-v1375.js` is sequential module 243, loaded last. It directly draws gunner detailed sprite, seats ring/shadow at feet+1, labels 12px above projected head, paints authoritative interior minimap plan with keeper/guest/exit/player last, and records `window.__finalDraw1375` metrics.
- Defined `__drawDetailedHero1373` alias; emergency repaint now 112 interior / 104 outdoor.
- Gunner bypasses unused per-frame design/pose/equipment composition in danger path (FPS root work). Label `placeNpcs()` cached once per frame. Interior minimap bypasses fragile wrapper chain.
- Cleaned horizontal rifle asset `assets/gun-rifle-horizontal-v1375.webp`: detached fragments removed, grip/trigger region kept at hands.
- Portrait HUD final layer: 76px minimap, 108px resource row, skills scale .62, 64px joystick, 34px quick buttons.
- Ren/Darya plates moved from head-122 to head-118; clamp floor relaxed so plates are not lifted off heads.

## Pixel measurements
- Interior hero target H=112; alpha body fraction .979 => projected body 109.6px.
- Interior NPC target bbox H=104px; ratio hero/NPC = 1.054.
- Hero projected width from final harness = 110px.
- Ring centre = feet+1, rx=46, ry=9; shadow centre = feet+1.
- Hero label centre = head-12.
- Interior minimap harness player marker = (150,163) for hero (704,1200), greenCross=false.
- Test: `node tests/v1375-final-draw.test.mjs` passed. Changed JS and inline script syntax passed.

## Honest limits / not live-proven here
- This subagent cannot operate live browser or phone. Parent must live-check exact v1375 saved-login observation/short walk only, and real-browser/phone disposable auth proof remains owed.
- FPS60 is not proven by repo/test; gunner compose bypass + single sprite + label cache + minimap bypass are root removals, live FPS must be measured.
- Animation remains unified-sprite pose/bob/sway/lean for final body; separate painted limb frames for every race/customization/item combination are not claimed.
- Four world design images are prepared for Eron approval and were not applied. Region 1 danger-scene fifth image remains to prepare/show.
- Sky south window: disposable isolated scroll only; no Eron sign-out/touch. No ascent proof claimed here.
- Checker untouched. No SQL.
