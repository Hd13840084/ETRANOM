/** ETRANOM V2224 — portrait bindings with all 40 specializations wired.
 *  Based on V2135 (same exports, same function names — game.js / party-ui.js
 *  imports keep working). Change vs V2135: the 32 missing specializations now
 *  resolve to their dedicated full-body art, exactly where the source itself
 *  expects them — assets/characters/v2063-fullbody/<id>.webp — per the source
 *  test character-portrait-bindings-v2135.test.mjs, the v2063 manifest and
 *  V2135_CHARACTER_ART_AND_ANIMATION_REPORT.md. NOT <id>_portrait.webp:
 *  that filename rule was a mistake in the first V2224 spec draft.
 *  The 32 .webp files themselves were removed by the V2203 purge (the folder
 *  holds only manifest.json) — V2224 image production must drop them at the
 *  paths below, or the source test's file-existence check still fails. */
import { CHARACTER_IDENTITY_ROSTER_V2047 } from './character-identity-roster-v2047.js?build=2135';
import { resolveMapSpecializationV2066 } from './character-map-binding-v2066.js?v=2135';

const SPECIAL_PORTRAITS = Object.freeze({
  wizard_arcane_mage: './assets/classes/arcane_mage_portrait.webp',
  wizard_elementalist: './assets/classes/elementalist_portrait.webp',
  wizard_warlock: './assets/classes/warlock_portrait.webp',
  wizard_necromancer: './assets/classes/necromancer_portrait.webp',
  warrior_sword_ascetic: './assets/classes/sword_ascetic_portrait.webp',
  warrior_iron_bastion: './assets/classes/iron_bastion_portrait.webp',
  warrior_chaos: './assets/classes/chaos_warrior_portrait.webp',
  warrior_apocalypse_harbinger: './assets/classes/apocalypse_harbinger_portrait.webp',
  // V2224: 32 full-body art paths, per v2063 manifest + source test.
  assassin_1: './assets/characters/v2063-fullbody/assassin_1.webp',
  assassin_2: './assets/characters/v2063-fullbody/assassin_2.webp',
  assassin_3: './assets/characters/v2063-fullbody/assassin_3.webp',
  assassin_4: './assets/characters/v2063-fullbody/assassin_4.webp',
  gunner_1: './assets/characters/v2063-fullbody/gunner_1.webp',
  gunner_2: './assets/characters/v2063-fullbody/gunner_2.webp',
  gunner_3: './assets/characters/v2063-fullbody/gunner_3.webp',
  gunner_4: './assets/characters/v2063-fullbody/gunner_4.webp',
  monk_1: './assets/characters/v2063-fullbody/monk_1.webp',
  monk_2: './assets/characters/v2063-fullbody/monk_2.webp',
  monk_3: './assets/characters/v2063-fullbody/monk_3.webp',
  monk_4: './assets/characters/v2063-fullbody/monk_4.webp',
  paladin_1: './assets/characters/v2063-fullbody/paladin_1.webp',
  paladin_2: './assets/characters/v2063-fullbody/paladin_2.webp',
  paladin_3: './assets/characters/v2063-fullbody/paladin_3.webp',
  paladin_4: './assets/characters/v2063-fullbody/paladin_4.webp',
  priest_1: './assets/characters/v2063-fullbody/priest_1.webp',
  priest_2: './assets/characters/v2063-fullbody/priest_2.webp',
  priest_3: './assets/characters/v2063-fullbody/priest_3.webp',
  priest_4: './assets/characters/v2063-fullbody/priest_4.webp',
  ranger_1: './assets/characters/v2063-fullbody/ranger_1.webp',
  ranger_2: './assets/characters/v2063-fullbody/ranger_2.webp',
  ranger_3: './assets/characters/v2063-fullbody/ranger_3.webp',
  ranger_4: './assets/characters/v2063-fullbody/ranger_4.webp',
  shaman_1: './assets/characters/v2063-fullbody/shaman_1.webp',
  shaman_2: './assets/characters/v2063-fullbody/shaman_2.webp',
  shaman_3: './assets/characters/v2063-fullbody/shaman_3.webp',
  shaman_4: './assets/characters/v2063-fullbody/shaman_4.webp',
  summoner_1: './assets/characters/v2063-fullbody/summoner_1.webp',
  summoner_2: './assets/characters/v2063-fullbody/summoner_2.webp',
  summoner_3: './assets/characters/v2063-fullbody/summoner_3.webp',
  summoner_4: './assets/characters/v2063-fullbody/summoner_4.webp'
});
const portraitById = new Map(CHARACTER_IDENTITY_ROSTER_V2047.map(entry => [
  entry.specializationId,
  SPECIAL_PORTRAITS[entry.specializationId] || null
]));
const norm = value => String(value ?? '').trim().toLowerCase().replace(/[\s\-‐‑–—]+/g, '_');
const nameToId = new Map();
for (const entry of CHARACTER_IDENTITY_ROSTER_V2047) {
  nameToId.set(norm(entry.specializationNameFa), entry.specializationId);
  nameToId.set(norm(entry.specializationId), entry.specializationId);
}
// Catalog names and older save/display aliases; all resolve to the same canonical art ID.
const ALIASES = Object.freeze({
  'آرکین میج':'wizard_arcane_mage','عنصرگرا':'wizard_elementalist','المنتالیست':'wizard_elementalist','وارلاک':'wizard_warlock','نکرومنسر':'wizard_necromancer',
  'شمشیرزن':'warrior_sword_ascetic','زاهد شمشیر':'warrior_sword_ascetic','دژ آهنین':'warrior_iron_bastion','دژ پولادین':'warrior_iron_bastion','جنگجوی آشوب':'warrior_chaos','آشوب':'warrior_chaos','منادی آخرالزمان':'warrior_apocalypse_harbinger','شوالیه ویرانی':'warrior_apocalypse_harbinger','آورنده آخرالزمان':'warrior_apocalypse_harbinger',
  'سایه رو':'assassin_1','سایه‌رو':'assassin_1','قاتل حرفه ای':'assassin_2','قاتل حرفه‌ای':'assassin_2','تیغ روح خوار':'assassin_3','تیغ روح‌خوار':'assassin_3','شبح مرگ':'assassin_4',
  'تک تیرانداز':'gunner_1','تک‌تیرانداز':'gunner_1','تیرانداز سریع':'gunner_2','تفنگدار عالم اموات':'gunner_3','تفنگدار جهنمی':'gunner_4',
  'راهب رزمی':'monk_1','راهب چی':'monk_2','راهب اهریمنی':'monk_3','راهب خون نوش':'monk_4','راهب خون‌نوش':'monk_4',
  'نگهبان مقدس':'paladin_1','شوالیه نور':'paladin_2','پالادین سقوط کرده':'paladin_3','پالادین سقوط‌کرده':'paladin_3','شوالیه دوزخ':'paladin_4',
  'روحانی مقدس':'priest_1','شفادهنده':'priest_2','کشیش نفرین':'priest_3','پیام آور مرگ':'priest_4','پیام‌آور مرگ':'priest_4',
  'شکارچی':'ranger_1','تیرانداز طبیعت':'ranger_2','شکارچی کابوس':'ranger_3','نگهبان جنگل سیاه':'ranger_4',
  'شمن طبیعت':'shaman_1','شمن ارواح':'shaman_2','شمن ابیس':'shaman_3','شمن تباهی':'shaman_4',
  'احضارگر موجودات':'summoner_1','احضارگر عناصر':'summoner_2','احضارگر شیاطین':'summoner_3','احضارگر باستانی':'summoner_4'
});
for (const [name, id] of Object.entries(ALIASES)) nameToId.set(norm(name), id);

export function getCharacterPortraitV2135(specializationId) {
  return portraitById.get(String(specializationId || '').trim()) || null;
}
export function getCharacterPortraitForNameV2135(name) {
  const id = nameToId.get(norm(name));
  return id ? getCharacterPortraitV2135(id) : null;
}
export function getCharacterPortraitForPlayerV2135(player = {}) {
  const id = resolveMapSpecializationV2066(player);
  return getCharacterPortraitV2135(id);
}
export function auditCharacterPortraitBindingsV2135() {
  const ids = [...portraitById.keys()];
  const missing = CHARACTER_IDENTITY_ROSTER_V2047.filter(entry => !portraitById.has(entry.specializationId)).map(entry => entry.specializationId);
  const missingName = CHARACTER_IDENTITY_ROSTER_V2047.filter(entry => !nameToId.has(norm(entry.specializationNameFa))).map(entry => entry.specializationId);
  const availablePortraits = ids.filter(id => !!portraitById.get(id));
  const missingPortraits = ids.filter(id => !portraitById.get(id));
  return Object.freeze({ specializationCount: ids.length, uniqueIds: new Set(ids).size, missing: Object.freeze(missing), missingName, portraitCount: availablePortraits.length, missingPortraits: Object.freeze(missingPortraits), portraitCoverageComplete: missingPortraits.length === 0, complete: ids.length === 40 && new Set(ids).size === 40 && missing.length === 0 && missingName.length === 0 });
}
