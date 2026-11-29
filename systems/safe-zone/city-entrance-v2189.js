// ETRANOM V2189 — corrective pass: coherent gate, clear approach, overlap-safe composition.
// Uses existing ETRANOM art only. Decorative rendering; no gameplay geometry is moved.
const ROOT = new URL('../../assets/safe-zone/', import.meta.url).href;
const SOURCES = Object.freeze({ arch:`${ROOT}world-kit-v2166/mossy_stone_arch_gate.png`, wall:`${ROOT}world-kit-v2166/mossy_stone_wall_segment.png` });
const images = Object.create(null);
if (typeof Image !== 'undefined') for (const [key,src] of Object.entries(SOURCES)) { const im=new Image(); im.decoding='async'; im.src=src; images[key]=im; }
const ARCH = Object.freeze({x:1500, groundY:520, width:258, height:270});
// Wall segment centers overlap slightly so their visible ends join; no detached fragments.
const WALLS = Object.freeze([1300,1245,1190,1700,1755,1810].map((x,i)=>Object.freeze({id:`wall-${i+1}`,x,y:520,width:150,height:96})));
const GATE_CORRIDOR = Object.freeze({topY:205,bottomY:675,topHalf:46,bottomHalf:112,centerX:1500});
function loaded(k){const im=images[k];return im?.complete&&im.naturalWidth>0?im:null;}
function inView(x,y,w,h,cx,cy){return x+w/2>=cx-220&&x-w/2<=cx+940&&y>=cy-240&&y-h<=cy+880;}
export function drawCityEntranceCorrectionGroundV2189(ctx,cx=0,cy=0){
 if(!ctx)return {corridor:0,threshold:0}; ctx.save();ctx.translate(-cx,-cy);
 const g=GATE_CORRIDOR;
 if(inView(g.centerX,(g.topY+g.bottomY)/2,224,g.bottomY-g.topY,cx,cy)){
  // Opaque, tapered road bed intentionally masks trees/props accidentally visible through the arch.
  ctx.fillStyle='#51483b';ctx.beginPath();ctx.moveTo(g.centerX-g.topHalf,g.topY);ctx.lineTo(g.centerX+g.topHalf,g.topY);ctx.lineTo(g.centerX+g.bottomHalf,g.bottomY);ctx.lineTo(g.centerX-g.bottomHalf,g.bottomY);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(27,24,21,.62)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(g.centerX-g.topHalf,g.topY);ctx.lineTo(g.centerX-g.bottomHalf,g.bottomY);ctx.moveTo(g.centerX+g.topHalf,g.topY);ctx.lineTo(g.centerX+g.bottomHalf,g.bottomY);ctx.stroke();
  // irregular paving stones, clipped to the road corridor
  ctx.save();ctx.beginPath();ctx.moveTo(g.centerX-g.topHalf,g.topY);ctx.lineTo(g.centerX+g.topHalf,g.topY);ctx.lineTo(g.centerX+g.bottomHalf,g.bottomY);ctx.lineTo(g.centerX-g.bottomHalf,g.bottomY);ctx.closePath();ctx.clip();
  for(let row=0;row<9;row++){const y=g.topY+row*54,half=g.topHalf+(g.bottomHalf-g.topHalf)*(row/8);ctx.strokeStyle=row%2?'rgba(177,157,126,.26)':'rgba(20,18,16,.34)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(g.centerX-half,y);ctx.lineTo(g.centerX+half,y);ctx.stroke();for(let col=-2;col<=2;col++){const x=g.centerX+col*36+(row%2?18:0);ctx.strokeStyle='rgba(196,177,143,.13)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y+25);ctx.stroke();}}
  ctx.restore();
  // Threshold stone directly under the arch, aligned to the same corridor.
  ctx.fillStyle='#8b806c';ctx.strokeStyle='#39342d';ctx.lineWidth=2;
  for(let i=0;i<3;i++){const y=490+i*12,half=76-i*5;ctx.beginPath();ctx.moveTo(1500-half,y);ctx.lineTo(1500+half,y);ctx.lineTo(1500+half-5,y+10);ctx.lineTo(1500-half+5,y+10);ctx.closePath();ctx.fill();ctx.stroke();}
 }
 ctx.restore();return {corridor:1,threshold:1};
}
export function drawCityEntranceCorrectionStructuresV2189(ctx,cx=0,cy=0,time=0,night=0){
 if(!ctx)return {arch:0,walls:0,lamps:0};ctx.save();ctx.translate(-cx,-cy);let arch=0,walls=0,lamps=0;
 const a=loaded('arch');if(a&&inView(ARCH.x,ARCH.groundY,ARCH.width,ARCH.height,cx,cy)){ctx.drawImage(a,ARCH.x-ARCH.width/2,ARCH.groundY-ARCH.height,ARCH.width,ARCH.height);arch=1;}
 const w=loaded('wall');if(w)for(const seg of WALLS){if(!inView(seg.x,seg.y,seg.width,seg.height,cx,cy))continue;ctx.drawImage(w,seg.x-seg.width/2,seg.y-seg.height,seg.width,seg.height);walls++;}
 // Wall-end lanterns only; no freestanding watchtower sprites competing with the arch silhouette.
 for(const x of [1260,1740]){const pulse=.75+.25*Math.sin(time/280+x);ctx.fillStyle='#302820';ctx.fillRect(x-3,477,6,30);ctx.fillStyle=`rgba(255,174,91,${.12+.58*pulse*night})`;ctx.shadowColor='#ffad5e';ctx.shadowBlur=night*(7+8*pulse);ctx.beginPath();ctx.arc(x,474,3+2*pulse,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;lamps++;}
 ctx.restore();return {arch,walls,lamps};
}
export function auditCityEntranceCorrectionV2189(){
 const errors=[];if(WALLS.length!==6)errors.push('wall-count');
 if(Math.abs(WALLS[0].x-WALLS[1].x)>60||Math.abs(WALLS[1].x-WALLS[2].x)>60)errors.push('left-wall-gap');
 if(Math.abs(WALLS[4].x-WALLS[3].x)>60||Math.abs(WALLS[5].x-WALLS[4].x)>60)errors.push('right-wall-gap');
 if(WALLS[2].x>=ARCH.x-ARCH.width/2||WALLS[3].x<=ARCH.x+ARCH.width/2)errors.push('wall-run-does-not-face-gate');
 if(GATE_CORRIDOR.centerX!==ARCH.x||GATE_CORRIDOR.topY>=ARCH.groundY)errors.push('approach-not-aligned');
 return Object.freeze({ok:errors.length===0,version:2189,arch:1,wallSegments:WALLS.length,watchtowerSprites:0,continuousApproach:1,errors:Object.freeze(errors)});
}
export const ETRANOM_CITY_ENTRANCE_CORRECTION_V2189=Object.freeze({arch:ARCH,walls:WALLS,corridor:GATE_CORRIDOR,visualOnly:true});
if(typeof window!=='undefined')window.ETRANOM_CITY_ENTRANCE_CORRECTION_AUDIT_V2189=auditCityEntranceCorrectionV2189();
