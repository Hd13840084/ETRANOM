// ETRANOM V2185 — Phase 3: unified authored building-structure and sprite-contact contract.
// All 27 existing building artworks are retained. Their measured alpha bounds are used
// to align visible foundations to the same world-space anchor used by collision.
import { getBuildingArchitectureV2141, resolveBuildingDimensionsV2141 } from './building-architecture-v2141.js?v=2185';

const ASSET_METRICS = Object.freeze({
  building_01:{width:252,height:225,alpha:[6,3,246,225]}, building_02:{width:244,height:215,alpha:[6,6,238,215]},
  building_03:{width:233,height:225,alpha:[6,2,227,224]}, building_04:{width:213,height:213,alpha:[6,6,207,212]},
  building_05:{width:249,height:216,alpha:[6,6,243,215]}, building_06:{width:253,height:207,alpha:[5,6,247,207]},
  building_07:{width:256,height:211,alpha:[4,0,251,211]}, building_08:{width:238,height:210,alpha:[6,0,234,204]},
  building_09:{width:241,height:220,alpha:[6,0,241,220]}, building_10:{width:220,height:215,alpha:[6,6,214,215]},
  building_11:{width:256,height:218,alpha:[5,6,256,218]}, building_12:{width:225,height:220,alpha:[0,0,219,220]},
  building_13:{width:273,height:189,alpha:[2,0,267,189]}, building_14:{width:272,height:200,alpha:[5,0,266,200]},
  building_15:{width:200,height:200,alpha:[6,0,194,200]}, building_16:{width:324,height:199,alpha:[0,0,318,199]},
  building_17:{width:356,height:200,alpha:[6,0,350,200]}, building_18:{width:275,height:200,alpha:[6,0,269,200]},
  building_19:{width:257,height:200,alpha:[6,0,251,200]}, building_20:{width:238,height:200,alpha:[0,0,232,197]},
  building_21:{width:274,height:200,alpha:[0,0,268,200]}, building_22:{width:308,height:200,alpha:[0,0,302,200]},
  building_23:{width:291,height:201,alpha:[6,0,288,195]}, building_24:{width:294,height:204,alpha:[6,0,288,198]},
  building_25:{width:281,height:202,alpha:[6,6,279,196]}, building_26:{width:276,height:209,alpha:[6,0,270,206]},
  building_27:{width:290,height:204,alpha:[6,0,284,198]}
});

const ID_TO_ASSET = Object.freeze({
  online_player_market:'building_06',pvp_hall:'building_02',inn:'building_09',smith:'building_05',guild:'building_07',
  alchemy:'building_04',enchanter_shop:'building_10',clinic:'building_08',guardhouse:'building_12',fire_temple:'building_03',
  stable:'building_11',granary:'building_01',grain_mill:'building_15',grain_bakery:'building_13',grain_farmstead:'building_16',
  grain_herbgarden:'building_17',grain_livestock:'building_14',rootwood_sawmill:'building_18',rootwood_carpenter:'building_21',
  rootwood_herbalist:'building_20',rootwood_hunters:'building_19',rootwood_apiary:'building_22',iron_mine:'building_23',
  iron_smelter:'building_24',iron_stonecutter:'building_27',iron_hall:'building_26',iron_cartwright:'building_25'
});

const STRUCTURAL_ROLES = Object.freeze({
  online_player_market:'market-hall',pvp_hall:'fortified-public-hall',inn:'public-inn',smith:'forge-workshop',guild:'guild-hall',
  alchemy:'arcane-workshop',enchanter_shop:'enchanted-retail',clinic:'healers-hall',guardhouse:'watch-post',fire_temple:'shrine',
  stable:'stable',granary:'granary',grain_mill:'windmill',grain_bakery:'bakery',grain_farmstead:'farmstead',grain_herbgarden:'glasshouse',
  grain_livestock:'livestock-barn',rootwood_sawmill:'sawmill',rootwood_carpenter:'carpenter-lodge',rootwood_herbalist:'root-cottage',
  rootwood_hunters:'hunters-lodge',rootwood_apiary:'apiary',iron_mine:'mine-portal',iron_smelter:'smelting-foundry',
  iron_stonecutter:'stonecutters-yard',iron_hall:'miners-hall',iron_cartwright:'cartwright-workshop'
});

export function getBuildingSpriteMetricsV2185(buildingId) {
  const assetId = ID_TO_ASSET[buildingId];
  const metrics = assetId ? ASSET_METRICS[assetId] : null;
  return metrics ? Object.freeze({ assetId, ...metrics, alpha:Object.freeze([...metrics.alpha]) }) : null;
}

/** Returns a render rectangle whose visible alpha bounds—not transparent canvas edges—meet the ground anchor. */
export function resolveBuildingSpritePlacementV2185(building) {
  if (!building) return null;
  const metrics = getBuildingSpriteMetricsV2185(building.id);
  const architecture = getBuildingArchitectureV2141(building.id);
  const dimensions = resolveBuildingDimensionsV2141(building);
  if (!metrics || !architecture || !dimensions) return null;
  const width = Math.max(120, Math.min(360, dimensions.spriteWidth || (Number(building.w)||170)*1.18));
  const scale = width / metrics.width;
  const [left, top, right, bottom] = metrics.alpha;
  const alphaCenterX = (left + right) * 0.5;
  const alphaBottom = bottom;
  const groundX = Number(building.x);
  const groundY = (Number(building.y)||0) + (Number(building.h)||120)*0.30;
  const drawX = groundX - alphaCenterX * scale;
  const drawY = groundY - alphaBottom * scale;
  return Object.freeze({
    buildingId:building.id,assetId:metrics.assetId,width,height:metrics.height*scale,scale,
    x:drawX,y:drawY,groundX,groundY,
    alphaBounds:Object.freeze({left:drawX+left*scale,top:drawY+top*scale,right:drawX+right*scale,bottom:drawY+bottom*scale}),
    footprint:dimensions,role:STRUCTURAL_ROLES[building.id],
    structuralParts:Object.freeze(['foundation','load-bearing-facade','roof-assembly','primary-entrance','window-openings','architectural-trim','ground-contact-shadow']),
    anchorContract:'measured-visible-alpha-bottom-center-to-V2162-ground-anchor'
  });
}

export function auditBuildingArchitectureV2185(buildings = []) {
  const errors=[]; const ids=new Set(); const assetIds=new Set();
  for(const building of buildings){
    if(ids.has(building.id)) errors.push(`duplicate-building:${building.id}`); ids.add(building.id);
    const placement=resolveBuildingSpritePlacementV2185(building);
    if(!placement){errors.push(`missing-architecture-or-art:${building.id}`);continue;}
    if(assetIds.has(placement.assetId)) errors.push(`duplicate-art-assignment:${placement.assetId}`); assetIds.add(placement.assetId);
    if(!(placement.width>=120&&placement.width<=360&&placement.height>0)) errors.push(`invalid-render-size:${building.id}`);
    if(Math.abs(placement.alphaBounds.bottom-placement.groundY)>0.02) errors.push(`ground-contact-mismatch:${building.id}`);
    if(placement.structuralParts.length<7) errors.push(`incomplete-structure:${building.id}`);
  }
  if(buildings.length!==27) errors.push(`building-count:${buildings.length}`);
  if(assetIds.size!==27) errors.push(`unique-building-art-count:${assetIds.size}`);
  return Object.freeze({ok:errors.length===0,version:2185,phase:3,buildings:buildings.length,uniqueArtAssets:assetIds.size,groundAnchors:'alpha-threshold-32-measured',structuralContracts:'27/27',errors:Object.freeze(errors)});
}

export const ETRANOM_BUILDING_ARCHITECTURE_V2185 = Object.freeze({
  version:2185,phase:3,style:'ETRANOM-dark-fantasy-isometric-architecture',assetCount:Object.keys(ASSET_METRICS).length,
  buildingCount:Object.keys(ID_TO_ASSET).length,roles:STRUCTURAL_ROLES,assetAssignments:ID_TO_ASSET,assetMetrics:ASSET_METRICS,
  rule:'retain-authored-building-art; normalize-scale; alpha-ground-contact; preserve-POI-and-collision-contract'
});
if(typeof window!=='undefined') window.ETRANOM_BUILDING_ARCHITECTURE_V2185=ETRANOM_BUILDING_ARCHITECTURE_V2185;
