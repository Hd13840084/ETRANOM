// ETRANOM V2225 — Complete systems data logic: skills, regions/monsters, all systems.
// Data files: content/packs/complete-systems/{skills,monsters-regions-2-10,systems}.json
// 44 specs (40 source + 4 hidden Ash Warden proposal) x 10 card skills = 440 skills.
// Regions 2-10: 9 x 6 zones x (5 normal + 1 mini/final boss) = 324 enemies (proposal names/themes).
export const COMPLETE_SYSTEMS_VERSION_V2225 = '2225.0.0';
export const EXPECTED_COUNTS_V2225 = Object.freeze({ specs: 44, skills: 440, monsters: 324, systems: 23 });
export function auditCompleteSystemsV2225(data) {
  const ok = data && data.specs === 44 && data.skills === 440 && data.monsters === 324 && data.systems === 23;
  return Object.freeze({ ok: !!ok, version: COMPLETE_SYSTEMS_VERSION_V2225, ...EXPECTED_COUNTS_V2225 });
}
export function skillCardIntentV2225(skill) {
  if (!skill || !skill.id) return Object.freeze({ ok: false, error: 'unknown_skill' });
  return Object.freeze({ ok: true, intent: `skill:${skill.id}`, card: true, nameFa: skill.nameFa });
}
