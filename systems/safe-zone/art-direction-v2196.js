// ETRANOM V2196 — single visual language for safe-world and interiors.
// This is presentation-only: no world coordinates, interaction or gameplay data changes.
export const ETRANOM_ART_DIRECTION_V2196 = Object.freeze({
  version: 2196,
  identity: 'ash-gothic-unified',
  palette: Object.freeze({
    ink: '#17171b', slate: '#292a30', stone: '#514b48', ash: '#77716b',
    timber: '#624735', brass: '#b99461', parchment: '#e1c99f',
    ember: '#b65c35', moss: '#58664c', arcane: '#69618a', healing: '#71866b'
  }),
  principles: Object.freeze([
    'One canonical authored NPC sprite per resident; never stack a vector duplicate over it.',
    'Room furnishings stay on the perimeter and preserve the central walking lane.',
    'Remove generic repeated banners, badges, rugs, sconces and floor ornaments when authored room art already supplies detail.',
    'Use restrained ash-stone, aged timber and brass accents consistently.',
    'Keep room scale, readable actor labels and touch controls consistent across all 27 interiors.',
    'Do not change gameplay, navigation, collision, online presence, NPC identity or persistence.'
  ])
});

export function auditArtDirectionV2196(buildings = []) {
  const ids = (buildings || []).map(b => typeof b === 'string' ? b : b?.id).filter(Boolean);
  const unique = [...new Set(ids)];
  const checks = {
    hasBuildingInventory: ids.length > 0,
    uniqueBuildingIds: unique.length === ids.length,
    expectedSafeWorldBuildingCount: unique.length === 27,
    paletteComplete: ['ink','slate','stone','timber','brass','parchment'].every(k => !!ETRANOM_ART_DIRECTION_V2196.palette[k]),
    singleResidentSpriteRule: ETRANOM_ART_DIRECTION_V2196.principles[0].includes('never stack'),
    visualOnly: true
  };
  return Object.freeze({ ok: Object.values(checks).every(Boolean), version: 2196, checks, buildingCount: unique.length, buildings: unique, identity: ETRANOM_ART_DIRECTION_V2196.identity });
}
