// ETRANOM V2195 — ambient settlement workers have permanent indoor home assignments.
// This legacy outdoor drawing entry intentionally renders no people; the resident roster
// is consumed by npc-residency-v2195.js and appears only in the corresponding interiors.
import { ETRANOM_AMBIENT_HOME_REGISTRY_V2195 } from './npc-residency-v2195.js?v=2195';

export function drawOutdoorVillageLifeV2115(){
  return Object.freeze({drawn:0,relocated:ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,version:2195});
}
export const OUTDOOR_VILLAGE_LIFE_V2115=Object.freeze({
  residents:ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,
  outdoorResidents:0,
  indoorResidents:ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,
  settlements:Object.freeze(['شهر خاکستر','کشتزار','ریشه‌چوب','سنگ‌آهن']),
  visualOnly:true,interactions:false,version:2195
});
export const OUTDOOR_VILLAGE_LIFE_PLACEMENTS_V2170=Object.freeze(
  ETRANOM_AMBIENT_HOME_REGISTRY_V2195.map(n=>Object.freeze({
    id:n.id,name:n.name,role:n.role,homeBuildingId:n.homeBuildingId,
    inside:true,groundAnchor:'interior-floor',renderScale:1.5
  }))
);
