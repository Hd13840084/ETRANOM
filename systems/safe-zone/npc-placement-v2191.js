// ETRANOM V2191 — authored resident placement for the safe world.
// Keeps named service NPCs readable, separated and close to their assigned buildings.
const PLACEMENTS = Object.freeze({
  captain_arden: [1630, 660], guard_mira: [1760, 660],
  elder_sena: [850, 1480], merchant_ren: [1450, 910],
  alchemist_liora: [1330, 1480], smith_bram: [1880, 1170],
  innkeeper_ella: [1120, 1170], guildmaster_toren: [1690, 1485],
  healer_nara: [2070, 1480], priest_amon: [930, 910],
  grain_miller_omid: [430, 710], grain_baker_tala: [565, 850],
  grain_headman_varo: [330, 930], grain_herbalist_vesa: [690, 670],
  rootwood_sawyer_daran: [2360, 850], rootwood_carpenter_nima: [2580, 990],
  rootwood_hunter_sorin: [2360, 1120], iron_miner_kaveh: [1680, 2160],
  iron_smelter_roha: [1920, 2160], iron_stonecutter_boran: [2110, 2310]
});
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function applyNpcPlacementsV2191(npcs){
  const byId=new Map((npcs||[]).map(n=>[n.id,n]));
  for(const [id,xy] of Object.entries(PLACEMENTS)){const npc=byId.get(id);if(npc){npc.x=xy[0];npc.y=xy[1];npc.placementVersion=2191;}}
  return auditNpcPlacementsV2191(npcs);
}
export function auditNpcPlacementsV2191(npcs){
  const list=(npcs||[]).filter(n=>PLACEMENTS[n.id]);const duplicateIds=Object.keys(PLACEMENTS).filter(id=>!list.some(n=>n.id===id));
  const overlaps=[];for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const d=distance(list[i],list[j]);if(d<76)overlaps.push({a:list[i].id,b:list[j].id,distance:Math.round(d)});}
  return Object.freeze({ok:duplicateIds.length===0&&overlaps.length===0,expected:Object.keys(PLACEMENTS).length,placed:list.length,missing:duplicateIds,overlaps,minimumSeparation:76});
}
export const ETRANOM_NPC_PLACEMENTS_V2191=PLACEMENTS;
