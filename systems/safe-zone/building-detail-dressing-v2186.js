// ETRANOM V2186 — Phase 4: authored exterior detail dressing for key safe-zone buildings.
// Reuses the project's own yard/prop artwork; decorative only, with no POI, collision or gameplay edits.
const YARD_ROOT = new URL('../../assets/safe-zone/yard-sprites-v2117/', import.meta.url);
const PROP_ROOT = new URL('../../assets/safe-zone/props-v2137/', import.meta.url);
const BUILDINGS = Object.freeze({
  smith: [ ['forge',-82,48,62,'yard'], ['anvil',58,58,48,'yard'], ['crates_sacks',112,35,42,'yard'] ],
  online_player_market: [ ['market_stall',-88,44,62,'yard'], ['market_cart',70,55,54,'prop'], ['barrels',122,36,42,'yard'] ],
  guild: [ ['guild_banner',-74,45,58,'yard'], ['weapon_rack',82,55,46,'yard'], ['lantern_post',-120,22,38,'prop'] ],
  alchemy: [ ['alchemy_shelf',-70,48,52,'yard'], ['herb_planter',64,56,44,'yard'], ['lantern_post',112,18,36,'prop'] ],
  enchanter_shop: [ ['alchemy_shelf',-62,45,48,'yard'], ['herb_planter',68,54,42,'yard'] ],
  inn: [ ['barrels',-82,48,48,'yard'], ['bench',70,57,54,'yard'], ['lantern_post',-120,18,38,'prop'] ],
  pvp_hall: [ ['weapon_rack',-82,50,48,'yard'], ['guild_banner',72,48,48,'yard'] ],
  clinic: [ ['herb_planter',-72,52,46,'yard'], ['barrels',74,58,40,'yard'] ],
  guardhouse: [ ['weapon_rack',-76,48,44,'yard'], ['lantern_post',72,22,38,'prop'] ],
  fire_temple: [ ['brazier',-78,54,46,'yard'], ['wayside_shrine',76,52,44,'prop'] ],
  stable: [ ['hay_trough',-82,54,50,'yard'], ['gate_fence',76,48,54,'yard'] ],
  granary: [ ['grain_cart',-78,55,52,'yard'], ['crates_sacks',76,50,44,'yard'] ],
  grain_mill: [ ['grain_cart',-76,54,50,'yard'], ['crates_sacks',74,52,44,'yard'] ],
  grain_bakery: [ ['bakery_oven',-68,50,48,'yard'], ['market_cart',72,56,48,'prop'] ],
  grain_farmstead: [ ['crop_bed',-76,50,58,'yard'], ['hay_trough',76,54,48,'yard'] ],
  grain_herbgarden: [ ['herb_planter',-72,52,48,'yard'], ['crop_bed',70,58,56,'yard'] ],
  grain_livestock: [ ['gate_fence',-78,52,58,'yard'], ['hay_trough',76,56,50,'yard'] ],
  rootwood_sawmill: [ ['crates_sacks',-82,54,48,'yard'], ['bench',78,54,52,'yard'] ],
  rootwood_carpenter: [ ['bench',-72,54,54,'yard'], ['crates_sacks',76,48,44,'yard'] ],
  rootwood_herbalist: [ ['herb_planter',-68,50,46,'yard'], ['barrels',72,56,40,'yard'] ],
  rootwood_hunters: [ ['weapon_rack',-72,52,46,'yard'], ['firewood_rack',74,55,46,'prop'] ],
  rootwood_apiary: [ ['crop_bed',-72,50,52,'yard'], ['barrels',74,55,42,'yard'] ],
  iron_mine: [ ['crates_sacks',-80,54,48,'yard'], ['firewood_rack',78,54,48,'prop'] ],
  iron_smelter: [ ['forge',-76,54,56,'yard'], ['anvil',74,58,44,'yard'] ],
  iron_stonecutter: [ ['anvil',-74,54,44,'yard'], ['crates_sacks',76,54,46,'yard'] ],
  iron_hall: [ ['guild_banner',-72,48,48,'yard'], ['barrels',76,55,42,'yard'] ],
  iron_cartwright: [ ['bench',-76,54,52,'yard'], ['grain_cart',76,55,48,'yard'] ]
});
const ANCHORS = Object.freeze({
  online_player_market:[1450,820],pvp_hall:[1690,820],inn:[1120,1080],smith:[1880,1080],guild:[1690,1390],alchemy:[1330,1390],
  enchanter_shop:[930,820],clinic:[2070,1390],guardhouse:[1690,560],fire_temple:[930,1470],stable:[2140,820],granary:[1120,1390],
  grain_mill:[430,610],grain_bakery:[565,760],grain_farmstead:[330,850],grain_herbgarden:[690,570],grain_livestock:[590,980],rootwood_sawmill:[2360,760],
  rootwood_carpenter:[2580,900],rootwood_herbalist:[2730,1120],rootwood_hunters:[2240,1110],rootwood_apiary:[2660,650],iron_mine:[1680,2070],
  iron_smelter:[1920,2070],iron_stonecutter:[2110,2220],iron_hall:[1580,2260],iron_cartwright:[2250,2020]
});
const CACHE = new Map();
function imageFor(kind,name){const key=`${kind}:${name}`;if(!CACHE.has(key)){const img=new Image();img.decoding='async';img.src=new URL(`${name}.png`,kind==='yard'?YARD_ROOT:PROP_ROOT).href;CACHE.set(key,img);}return CACHE.get(key);}
const ITEMS = Object.freeze(Object.entries(BUILDINGS).flatMap(([buildingId,rows])=>{const [x,y]=ANCHORS[buildingId];return rows.map(([asset,dx,dy,width,kind],index)=>Object.freeze({id:`${buildingId}:${asset}:${index}`,buildingId,asset,kind,x:x+dx,y:y+dy,width}));}));
function drawItem(ctx,item){const img=imageFor(item.kind,item.asset);if(!img.complete||!img.naturalWidth)return false;const w=item.width,h=w*img.naturalHeight/img.naturalWidth;ctx.drawImage(img,item.x-w/2,item.y-h,w,h);return true;}
export function drawBuildingDetailDressingV2186(ctx,camX=0,camY=0){if(!ctx||!ctx.drawImage)return;const visible=ITEMS.filter(p=>p.x>=camX-260&&p.x<=camX+1060&&p.y>=camY-220&&p.y<=camY+920).sort((a,b)=>(a.x+a.y)-(b.x+b.y));ctx.save();for(const item of visible)drawItem(ctx,item);ctx.restore();}
export function drawForegroundBuildingDetailDressingV2186(ctx,playerX,playerY){if(!ctx||!ctx.drawImage)return;const depth=Number(playerX)+Number(playerY);const visible=ITEMS.filter(p=>p.x+p.y>depth).sort((a,b)=>(a.x+a.y)-(b.x+b.y));ctx.save();for(const item of visible){const img=imageFor(item.kind,item.asset);if(!img.complete||!img.naturalWidth)continue;const h=item.width*img.naturalHeight/img.naturalWidth,dx=Number(playerX)-item.x,dy=Number(playerY)-(item.y-h/2),sx=.72*(dx-dy),sy=.36*(dx+dy);if(Math.abs(sx)<=item.width*.5+24&&Math.abs(sy)<=h*.5+36)drawItem(ctx,item);}ctx.restore();}
export function auditBuildingDetailDressingV2186(){const errors=[];for(const [id,rows] of Object.entries(BUILDINGS)){if(!ANCHORS[id])errors.push(`missing-anchor:${id}`);if(!rows.length)errors.push(`empty-detail-set:${id}`);for(const row of rows){if(row[2]<0||row[3]<24||row[3]>70)errors.push(`invalid-detail:${id}:${row[0]}`);if(!['yard','prop'].includes(row[4]))errors.push(`invalid-source:${id}:${row[0]}`);}}return Object.freeze({ok:errors.length===0,version:2186,phase:4,buildingCount:Object.keys(BUILDINGS).length,detailSpritePlacements:ITEMS.length,errors:Object.freeze(errors)});}
export const ETRANOM_BUILDING_DETAIL_DRESSING_V2186=Object.freeze({version:2186,phase:4,buildingCount:Object.keys(BUILDINGS).length,detailSpritePlacements:ITEMS.length,buildings:Object.freeze(Object.keys(BUILDINGS)),placements:ITEMS,policy:'reuse-authored-project-assets; visual-only; preserve-POI-collision-online-gameplay'});
if(typeof window!=='undefined')window.ETRANOM_BUILDING_DETAIL_DRESSING_V2186=ETRANOM_BUILDING_DETAIL_DRESSING_V2186;
