/**
 * ETRANOM V2194 — Stage 50 / Phase 11: safe-world light & shadow refinement.
 * Adds authored, world-space soft contact + directional shadows for the actual
 * safe-settlement buildings and accepted tree placements. Visual-only; no collision,
 * movement, NPC, navigation, persistence, or online state is modified.
 */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=(v,f=0)=>Number.isFinite(Number(v))?Number(v):f;

export function resolveWorldSunVectorV2194(hour=12,minute=0){
  const h=((finite(hour)+finite(minute)/60)%24+24)%24;
  // A low-angle warm sun at dawn/dusk, high noon shadow shortened.
  const phase=((h-6)/12)*Math.PI;
  const elevation=clamp(Math.sin(Math.PI*(h-6)/12),0,1);
  return Object.freeze({hour:h,dx:-Math.cos(phase),dy:-Math.sin(phase),elevation,night:h>=20||h<5});
}

function visible(x,y,cx,cy,margin=260){
  return x>=cx-margin&&x<=cx+1500+margin&&y>=cy-margin&&y<=cy+1200+margin;
}

function drawSoftGroundShadow(ctx,x,y,rx,ry,alpha){
  const g=ctx.createRadialGradient(x,y,Math.max(1,ry*.08),x,y,Math.max(rx,ry));
  g.addColorStop(0,`rgba(5,7,12,${alpha})`);
  g.addColorStop(.52,`rgba(5,7,12,${alpha*.55})`);
  g.addColorStop(1,'rgba(5,7,12,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
}

function drawDirectionalShadow(ctx,x,y,w,d,height,sun,alpha){
  const spread=clamp(height*(.20+.48*(1-sun.elevation)),8,Math.max(18,height*.72));
  const sx=sun.dx*spread,sy=sun.dy*spread*.48;
  const hw=w*.42,hd=d*.40;
  const base=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  ctx.beginPath();
  base.forEach(([px,py],i)=>{const xx=x+px,yy=y+py;if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy);});
  [...base].reverse().forEach(([px,py])=>ctx.lineTo(x+px+sx,y+py+sy));
  ctx.closePath();ctx.fillStyle=`rgba(5,7,12,${alpha})`;ctx.fill();
  ctx.strokeStyle=`rgba(5,7,12,${alpha*.28})`;ctx.lineWidth=Math.max(3,Math.min(14,w*.045));ctx.stroke();
}

export function drawSafeWorldDepthShadowsV2194(ctx,camX=0,camY=0,hour=12,minute=0,timeMs=0,buildings=[],vegetation=[]){
  if(!ctx?.save||!ctx?.restore||!ctx?.beginPath||!ctx?.createRadialGradient)
    return Object.freeze({ok:false,buildings:0,trees:0,contactShadows:0,directionalShadows:0});
  const cx=finite(camX),cy=finite(camY),sun=resolveWorldSunVectorV2194(hour,minute);
  const daylight=clamp(.28+sun.elevation*.72,0,1);
  const shadowAlpha=(sun.night?.13:.075)+daylight*.055;
  let buildingCount=0,treeCount=0,contactShadows=0,directionalShadows=0;
  ctx.save();ctx.globalCompositeOperation='multiply';
  // Buildings: actual cityPOI geometry; anchor follows the established V2185 visible-alpha ground contract.
  for(const b of Array.isArray(buildings)?buildings:[]){
    const x=finite(b?.x,NaN),y=finite(b?.y,NaN),w=finite(b?.w,NaN),h=finite(b?.h,NaN);
    if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0||!visible(x,y,cx,cy,360))continue;
    const gy=y+h*.30,depth=Math.max(24,w*.42);
    drawSoftGroundShadow(ctx,x+3,gy+depth*.10,w*.52,depth*.43,shadowAlpha*.95);
    drawDirectionalShadow(ctx,x,gy,w*.92,depth,Math.max(38,h*.72),sun,shadowAlpha*.62);
    buildingCount++;contactShadows++;directionalShadows++;
  }
  // Trees: use only accepted tree anchors; understory is low ground cover and does not cast tall shadows.
  for(const p of Array.isArray(vegetation)?vegetation:[]){
    if(p?.kind!=='tree')continue;
    const x=finite(p.x,NaN),y=finite(p.y,NaN),w=finite(p.width,NaN);
    if(![x,y,w].every(Number.isFinite)||w<=0||!visible(x,y,cx,cy,300))continue;
    const gy=y+4,canopy=clamp(w*.18,12,34),height=clamp(w*1.12,65,190);
    drawSoftGroundShadow(ctx,x+2,gy+canopy*.10,w*.43,canopy*.48,shadowAlpha*.78);
    drawDirectionalShadow(ctx,x,gy,w*.74,canopy,height,sun,shadowAlpha*.46);
    treeCount++;contactShadows++;directionalShadows++;
  }
  ctx.restore();
  return Object.freeze({ok:true,buildings:buildingCount,trees:treeCount,contactShadows,directionalShadows,sun,quality:'mobile-soft-radial-plus-polygonal'});
}

export function auditSafeWorldDepthLightingV2194(buildings=[],vegetation=[]){
  const validBuildings=(Array.isArray(buildings)?buildings:[]).filter(b=>[b?.x,b?.y,b?.w,b?.h].every(v=>Number.isFinite(Number(v))&&Number(v)>0)).length;
  const validTrees=(Array.isArray(vegetation)?vegetation:[]).filter(p=>p?.kind==='tree'&&[p.x,p.y,p.width].every(v=>Number.isFinite(Number(v))&&Number(v)>0)).length;
  const dawn=resolveWorldSunVectorV2194(6,0),noon=resolveWorldSunVectorV2194(12,0),night=resolveWorldSunVectorV2194(0,0);
  const ok=validBuildings>0&&validTrees>0&&dawn.elevation===0&&noon.elevation===1&&night.night;
  return Object.freeze({ok,version:2194,stage:11,validBuildings,validTrees,lightingCycle:true,softContactShadows:true,directionalShadows:true,visualOnly:true});
}

export const ETRANOM_SAFE_WORLD_DEPTH_LIGHTING_V2194=Object.freeze({version:2194,stage:11,shadowModel:'soft-contact-plus-directional-polygon',sunCycle:'worldClock-hour-minute',sourceGeometry:'cityPOI plus accepted tree placements',renderPass:'ground-underlay-before-roads-and-structures',mobileFriendly:true,visualOnly:true,limitations:Object.freeze(['stylized 2D approximation, not physically calibrated ray tracing','shadows are limited to authored building and tree anchors','point-light occlusion remains in the existing V2154 pass'])});
