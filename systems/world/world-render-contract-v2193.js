/** ETRANOM V2193 — complete safe-world render contract.
 * Visual-only contract: ground substrate -> terrain relief -> water/shadows ->
 * circulation -> ground dressing -> static props/structures -> vegetation ->
 * depth-sorted actors -> foreground occluders -> lighting/weather/UI.
 */
export const ETRANOM_WORLD_RENDER_CONTRACT_V2193 = Object.freeze({
  version: 2193,
  projection: 'ground-contact-x-plus-y',
  layers: Object.freeze([
    'substrate', 'terrain-relief', 'water-bed', 'cast-shadows', 'roads-and-plazas',
    'seasonal-ground', 'ground-decals', 'background-nature', 'static-props',
    'buildings-and-yards', 'rear-vegetation', 'rear-actors', 'local-actor',
    'front-actors', 'foreground-occluders', 'lighting-weather', 'screen-ui'
  ]),
  invariants: Object.freeze([
    'Ground and terrain are always below roads, props, structures and actors.',
    'All actor depth uses the visible foot-contact anchor.',
    'Tall vegetation and building fronts may occlude actors only in the foreground pass.',
    'UI and nameplates remain screen-space and are not sorted with world sprites.',
    'Navigation, collision, NPC identity, online state and saves are not changed.'
  ])
});

export function auditWorldRenderContractV2193() {
  const layers = ETRANOM_WORLD_RENDER_CONTRACT_V2193.layers;
  const index = name => layers.indexOf(name);
  const checks = {
    substrateBeforeTerrain: index('substrate') < index('terrain-relief'),
    terrainBeforeRoads: index('terrain-relief') < index('roads-and-plazas'),
    groundBeforeStructures: index('ground-decals') < index('buildings-and-yards'),
    rearActorsBeforeFrontActors: index('rear-actors') < index('front-actors'),
    actorsBeforeOccluders: index('local-actor') < index('foreground-occluders'),
    worldBeforeUI: index('foreground-occluders') < index('screen-ui'),
    uniqueLayers: new Set(layers).size === layers.length
  };
  return Object.freeze({ ok: Object.values(checks).every(Boolean), version: 2193, checks, layers: [...layers], visualOnly: true });
}
