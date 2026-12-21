// ETRANOM V2195 — canonical indoor residency for every safe-world NPC.
// Residents are rendered only in their home building interior, never as outdoor map actors.
import { getSafeZoneInteriorDesignV2046 } from './interior-designs-v2046.js?v=2195';
import { getInteriorArchitectureV2144 } from './interior-architecture-v2144.js?v=2195';

export const ETRANOM_NPC_HOME_REGISTRY_V2195 = Object.freeze({
  captain_arden: 'guardhouse', guard_mira: 'guardhouse', elder_sena: 'fire_temple',
  merchant_ren: 'online_player_market', alchemist_liora: 'alchemy', smith_bram: 'smith',
  innkeeper_ella: 'inn', guildmaster_toren: 'guild', healer_nara: 'clinic', priest_amon: 'enchanter_shop',
  grain_miller_omid: 'grain_mill', grain_baker_tala: 'grain_bakery', grain_headman_varo: 'grain_farmstead',
  grain_herbalist_vesa: 'grain_herbgarden', rootwood_sawyer_daran: 'rootwood_sawmill',
  rootwood_carpenter_nima: 'rootwood_carpenter', rootwood_hunter_sorin: 'rootwood_hunters',
  iron_miner_kaveh: 'iron_mine', iron_smelter_roha: 'iron_smelter', iron_stonecutter_boran: 'iron_stonecutter'
});
const CANDIDATES = Object.freeze([[2,2],[8,2],[2,6],[8,6],[5,1.5],[5,6.5],[1.5,4],[8.5,4],[3,2],[7,2],[3,6],[7,6]]);
export const ETRANOM_AMBIENT_HOME_REGISTRY_V2195 = Object.freeze([
  ['ambient-worker-1','online_player_market','سامان','بازرگان بازار'],['ambient-worker-2','pvp_hall','رهام','داور تالار'],
  ['ambient-worker-3','guardhouse','اِلریک','نگهبان شیفت'],['ambient-worker-4','smith','یونس','شاگرد آهنگر'],
  ['ambient-worker-5','inn','مهسا','پیشخدمت مهمان‌خانه'],['ambient-worker-6','clinic','آرزو','دستیار درمانگاه'],
  ['ambient-worker-7','guild','بهرام','دبیر انجمن'],['ambient-worker-8','stable','سام','مهتر اصطبل'],
  ['ambient-worker-9','grain_farmstead','باران','کشاورز'],['ambient-worker-10','granary','ماهان','انباردار غله'],
  ['ambient-worker-11','grain_bakery','تارا','نان‌پز'],['ambient-worker-12','grain_herbgarden','هانا','باغبان دارویی'],
  ['ambient-worker-13','grain_livestock','فرهاد','دامدار'],['ambient-worker-14','rootwood_sawmill','دارا','کارگر چوب‌بری'],
  ['ambient-worker-15','rootwood_carpenter','آرمان','شاگرد نجار'],['ambient-worker-16','rootwood_herbalist','ویانا','گیاه‌چین'],
  ['ambient-worker-17','rootwood_hunters','سورنا','ردیاب جنگل'],['ambient-worker-18','rootwood_apiary','نوشین','زنبوردار'],
  ['ambient-worker-19','iron_mine','کاویان','معدن‌کار'],['ambient-worker-20','iron_smelter','روژان','کارگر کوره'],
  ['ambient-worker-21','iron_stonecutter','بُرزین','سنگ‌تراش'],['ambient-worker-22','iron_hall','آبتین','مسئول معدن'],
  ['ambient-worker-23','iron_cartwright','مانی','گاری‌ساز']
].map(([id,homeBuildingId,name,role])=>Object.freeze({id,homeBuildingId,name,role,canTalk:false,ambient:true})));

const distSegment=(p,w)=>{const dx=w.x2-w.x1,dy=w.y2-w.y1,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((p.x-w.x1)*dx+(p.y-w.y1)*dy)/l));return Math.hypot(p.x-(w.x1+t*dx),p.y-(w.y1+t*dy));};
export function getInteriorResidentSpotV2195(buildingId,index=0,occupied=[]){
  const design=getSafeZoneInteriorDesignV2046(buildingId),arch=getInteriorArchitectureV2144(buildingId);
  const furniture=design?.spots||[],walls=arch?.partitions||[],entrance=arch?.entrance||{edge:'south',x:5,width:1};
  const ranked=CANDIDATES.map(([x,y],order)=>{const p={x,y};const furnitureGap=Math.min(Infinity,...furniture.map(o=>Math.hypot(x-o.x,y-o.y)));const wallGap=Math.min(Infinity,...walls.map(w=>distSegment(p,w)));const actorGap=Math.min(Infinity,...occupied.map(o=>Math.hypot(x-o.x,y-o.y)));const doorGap=entrance.edge==='south'?Math.hypot(x-(Number(entrance.x)||5),y-8):Infinity;const score=Math.min(furnitureGap-0.95,wallGap-0.55,actorGap-1.05,doorGap-1.25)+Math.max(0,Math.min(y,8-y))*.015-order*.0001;return {p,score,order};}).sort((a,b)=>b.score-a.score||a.order-b.order);
  return Object.freeze(ranked[0].p);
}
export function getInteriorResidentsV2195(buildingId,npcs=[]){const named=(npcs||[]).filter(n=>ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]===buildingId).map(n=>({...n,homeBuildingId:buildingId,canTalk:true,ambient:false}));const ambient=ETRANOM_AMBIENT_HOME_REGISTRY_V2195.filter(n=>n.homeBuildingId===buildingId);return [...named,...ambient];}
export function getAllInteriorResidentsV2195(npcs=[]){return [...(npcs||[]).filter(n=>ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]).map(n=>({...n,homeBuildingId:ETRANOM_NPC_HOME_REGISTRY_V2195[n.id],canTalk:true,ambient:false})),...ETRANOM_AMBIENT_HOME_REGISTRY_V2195];}
export function getInteriorResidentSpotsForBuildingV2195(buildingId){const count=Object.values(ETRANOM_NPC_HOME_REGISTRY_V2195).filter(id=>id===buildingId).length+ETRANOM_AMBIENT_HOME_REGISTRY_V2195.filter(n=>n.homeBuildingId===buildingId).length;const spots=[];Array.from({length:count},(_,i)=>i).forEach(i=>spots.push(getInteriorResidentSpotV2195(buildingId,i,spots)));return Object.freeze(spots);}
export function bindNpcHomesV2195(npcs=[]){for(const n of npcs){const home=ETRANOM_NPC_HOME_REGISTRY_V2195[n.id];if(home)n.homeBuildingId=home;}return auditNpcResidencyV2195(npcs);}
export function auditNpcResidencyV2195(npcs=[]){
 const rows=npcs||[],known=Object.keys(ETRANOM_NPC_HOME_REGISTRY_V2195),missing=known.filter(id=>!rows.some(n=>n.id===id)),unknown=rows.filter(n=>!ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]).map(n=>n.id),mismatches=rows.filter(n=>ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]&&n.homeBuildingId!==ETRANOM_NPC_HOME_REGISTRY_V2195[n.id]).map(n=>n.id),duplicates=known.filter(id=>rows.filter(n=>n.id===id).length!==1);
 const buildings=[...new Set([...Object.values(ETRANOM_NPC_HOME_REGISTRY_V2195),...ETRANOM_AMBIENT_HOME_REGISTRY_V2195.map(n=>n.homeBuildingId)])];const spotErrors=[];for(const id of buildings){const occupants=getInteriorResidentsV2195(id,rows);const used=[];occupants.forEach((n,i)=>{const p=getInteriorResidentSpotV2195(id,i,used);if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>10||p.y<0||p.y>8)spotErrors.push(`${id}:${n.id}:out-of-bounds`);used.push(p);});}
 const ambientIds=ETRANOM_AMBIENT_HOME_REGISTRY_V2195.map(n=>n.id),ambientDuplicates=ambientIds.filter((id,i)=>ambientIds.indexOf(id)!==i),ambientMissing=ETRANOM_AMBIENT_HOME_REGISTRY_V2195.filter(n=>!n.homeBuildingId||!n.name||!n.role).map(n=>n.id);const errors=[...missing.map(x=>`missing:${x}`),...unknown.map(x=>`unknown:${x}`),...mismatches.map(x=>`home-mismatch:${x}`),...duplicates.map(x=>`duplicate:${x}`),...ambientDuplicates.map(x=>`ambient-duplicate:${x}`),...ambientMissing.map(x=>`ambient-incomplete:${x}`),...spotErrors];return Object.freeze({ok:errors.length===0,version:2195,npcs:rows.length,assigned:known.length,ambientResidents:ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,totalIndoorResidents:known.length+ETRANOM_AMBIENT_HOME_REGISTRY_V2195.length,uniqueHomes:buildings.length,coveredBuildings:buildings.length,missing,unknown,mismatches,duplicates,spotErrors,errors:Object.freeze(errors)});
}
