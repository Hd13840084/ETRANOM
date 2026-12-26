# ETRANOM world/building design specification v1372 — approval gate

Status: **prepared for Eron approval; not applied**. No unapproved world or building design in this document is live in v1372.

Source: `workspace/etranom-world-upgrade/ETRANOM-WORLD-UPGRADE-BLUEPRINT.md`.

## Locked scale and camera

- 1 world unit = 1 metre; logical grid 1×1 m; collision/navigation grid 0.25 m.
- Orthographic three-quarter camera, yaw 45°, pitch 55° (inside the locked 50–60° range).
- Adult hero reference height 1.75 m; portrait phone hero 88–104 CSS px.
- Ordinary door 1.1×2.25 m; building floor 3.0 m; one-storey roofed house 4.6–5.6 m total.
- Hero collision radius 0.28 m. Every visible solid has collision; every collision has a visible solid.

## Building construction

Every building is a separate entity composed from foundation, front wall, side wall, corner, front/side roof, ridge, door, windows, chimney, sign, awning, steps and front props. It has a real footprint, height, entrance anchor, interior, contact shadow, depth key, occlusion/fade parts and interaction range. A single pasted building picture is not accepted.

Reference footprints/heights: market stall 3×2.5 m / 3.2 m total; small house 5×4 / 5; shop/workshop 6×5 / 5.6; inn 8×6 / 8.4; forge 7×5.5 / 6.2; temple/hall 9×7 / 8.5; tower 4×4 / 12.

Interiors are separate same-scale walkable maps with cut/front walls, floor, furniture, work props, NPC service/quest anchors, window/fire light and usable objects. Player houses use the same parts across all 20 types × 5 stages; footprint and collision grow with the visible stage.

## Living world systems

- Terrain, height, surface, collision, navigation, entities, interactions, lights, ambient, spawns and occluders are separate map layers.
- 16×16 m chunks; only visible chunks plus one preload ring are active.
- Water, fire, smoke, trees, grass, flags and curtains share wind/time state.
- Day/night and weather change light, NPC schedules, shop state, animals, monsters and ambient sound.
- NPCs have home, workplace, food/sleep anchors, 5–8 daily schedule rows and rain/danger/quest overrides.
- Animals and ambient creatures use navigation/collision and react to hero, weather and danger.
- Roofs/tree canopies fade when hiding the hero; hero silhouette and foot ring remain readable.

## Asset list requiring design approval

### Ash City and settlements
Terrain/paths/steps/bridges/walls; inn, clinic, alchemy, forge, tailor, enchanter, fire temple, barracks, Ren market, arena, stable, guild and decorative houses; farm, bakery, mill, granary, herb house, hunter lodge, carpenter, apiary, mine, smelter, cartwright, stonecutter and hall; shared wall/roof/door/window/chimney/sign/awning/fence/gate/lamp/bench/barrel/crate/cart/well/fountain/stall parts; complete interiors and work props; residents, customers, cats, dogs, chickens, horses, birds and insects.

### Each of 10 danger regions
Complete terrain transition set, paths, cliffs, slopes, bridges and water/lava/ice/sand edges; 12–20 plants/trees, 8–12 rocks/ruins/landmarks, 6–10 environmental props, camps/shrines/interaction points, region light/weather/particles/sound, full-frame monsters/mini-boss/boss with idle/walk/attack/hit/death.

### Outside city and sky
20 house types × 5 real construction stages, plots, paths, fences, gardens, wells, storage and yard props; limited ready halls/workshop/job tower/return gate; 50 straight natural bridges; floating islands, waterfalls, sky city buildings/NPCs, luminous plants, clouds, appearance sign and teleport-scroll effect.

## Approval and proof gates

1. Show Ash City reference scene design first: hero, Ren, Liora, fountain, market, house, tree, lamp and stall in portrait.
2. Apply only after Eron approves that exact design.
3. Prove scale, door, building height, ring at feet, HUD ≤25% and phone FPS on the exact live link.
4. Then prove chunk/collision/navigation/depth/occlusion/interaction by walking around and entering buildings.
5. Expand city → settlements/outside → regions → sky, with live proof at each gate.

No copyrighted asset or code from comparable games is copied; only general scale, readability and construction methods are adapted into ETRANOM's own style.
