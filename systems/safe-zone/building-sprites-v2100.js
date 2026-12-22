import { resolveBuildingSpritePlacementV2185 } from './building-architecture-v2185.js?v=2185';
import { drawSeasonalBuildingCapV2159 } from '../world/seasonal-world-v2159.js?v=2159';
// ETRANOM V2100 — authored isometric building sprites for the 27 existing safe-zone POIs.
// Visual-only replacement layer: preserves POI IDs, world anchors, interaction targets and gameplay data.
const ROOT = './assets/safe-zone/buildings-v2100/';
const FILES = {
  online_player_market:'building_06.png', pvp_hall:'building_02.png', inn:'building_09.png', smith:'building_05.png',
  guild:'building_07.png', alchemy:'building_04.png', enchanter_shop:'building_10.png', clinic:'building_08.png',
  guardhouse:'building_12.png', fire_temple:'building_03.png', stable:'building_11.png', granary:'building_01.png',
  grain_mill:'building_15.png', grain_bakery:'building_13.png', grain_farmstead:'building_16.png', grain_herbgarden:'building_17.png', grain_livestock:'building_14.png',
  rootwood_sawmill:'building_18.png', rootwood_carpenter:'building_21.png', rootwood_herbalist:'building_20.png', rootwood_hunters:'building_19.png', rootwood_apiary:'building_22.png',
  iron_mine:'building_23.png', iron_smelter:'building_24.png', iron_stonecutter:'building_27.png', iron_hall:'building_26.png', iron_cartwright:'building_25.png'
};
const CACHE = new Map();
function getImage(file){let img=CACHE.get(file);if(!img&&typeof Image!=='undefined'){img=new Image();img.src=ROOT+file;CACHE.set(file,img);}return img;}
export function drawBuildingSpriteV2100(ctx,o,season='summer'){
 if(!ctx||!o||typeof ctx.drawImage!=='function')return false;
 const file=FILES[o.id];if(!file)return false;
 const img=getImage(file);if(!img||!img.complete||!img.naturalWidth)return false;
 const placement=resolveBuildingSpritePlacementV2185(o);if(!placement)return false;
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 // The contact shadow follows the gameplay footprint; the artwork itself is aligned
 // by measured opaque-pixel bounds so its foundation visibly touches the ground.
 const footprintLength=placement.footprint.length || (Number(o.w)||170)*.82;
 const footprintDepth=placement.footprint.depth || (Number(o.h)||120)*.64;
 ctx.fillStyle='rgba(3,5,9,.38)';
 ctx.beginPath();
 ctx.moveTo(placement.groundX-footprintLength*.5,placement.groundY);
 ctx.lineTo(placement.groundX,placement.groundY-footprintDepth*.5);
 ctx.lineTo(placement.groundX+footprintLength*.5,placement.groundY);
 ctx.lineTo(placement.groundX,placement.groundY+footprintDepth*.5);
 ctx.closePath();ctx.fill();
 ctx.drawImage(img,placement.x,placement.y,placement.width,placement.height);
 drawSeasonalBuildingCapV2159(ctx,placement.x,placement.y,placement.width,placement.height,season,o.id);
 ctx.restore();
 return true;
}

// Foreground occlusion uses exactly the same measured sprite placement as the back pass.
export function drawForegroundBuildingSpritesV2127(ctx,buildings,playerX,playerY,season='summer'){
 if(!ctx||!Array.isArray(buildings))return;
 const playerDepth=Number(playerX)+Number(playerY),front=[];
 for(const o of buildings){
  const placement=resolveBuildingSpritePlacementV2185(o);if(!placement)continue;
  const depth=placement.groundX+placement.groundY;
  if(depth<=playerDepth)continue;
  const dx=Number(playerX)-placement.groundX,dy=Number(playerY)-(placement.groundY-placement.height*.48);
  const screenX=.72*(dx-dy),screenY=.36*(dx+dy);
  if(Math.abs(screenX)>placement.width*.5+30||Math.abs(screenY)>placement.height*.5+52)continue;
  front.push({building:o,placement,depth});
 }
 front.sort((a,b)=>a.depth-b.depth);
 for(const item of front)drawBuildingSpriteV2100(ctx,item.building,season);
}

export const BUILDING_SPRITES_V2100={count:Object.keys(FILES).length,ids:Object.keys(FILES)};
