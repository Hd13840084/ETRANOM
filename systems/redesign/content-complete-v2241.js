// ETRANOM V2241 — Complete content counts audit.
export const CONTENT_COUNTS_V2241 = Object.freeze({"monsters": 360, "regions": 10, "zonesPerRegion": 6, "towers": 10, "towerFloors": 200, "items": 2600, "recipes": 2600, "materials": 420, "npcs": 90, "quests": 120, "playerSkills": 520, "monsterSkills": 1200});
export function auditContentCompleteV2241(data) {
  const ok = data && Object.entries(CONTENT_COUNTS_V2241).every(([k,v]) => data[k] === v);
  return Object.freeze({ ok: !!ok, ...CONTENT_COUNTS_V2241 });
}
