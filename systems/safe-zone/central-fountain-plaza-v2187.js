// ETRANOM V2187 — Stage 43 / Phase 5: authored central fountain plaza.
// Uses the existing ETRANOM gothic plaza sprite; purely visual, no navigation/collision/gameplay changes.
const ASSET_URL = new URL('../../assets/safe-zone/sprite-conversion-v2118/central_plaza.png', import.meta.url);
export const ETRANOM_CENTRAL_FOUNTAIN_PLAZA_V2187 = Object.freeze({
  version: 2187, phase: 5, asset: 'central_plaza.png',
  center: Object.freeze({ x: 1500, y: 1050 }),
  size: Object.freeze({ width: 370, height: 354.6 }),
  waterAccent: Object.freeze({ x: 1500, y: 1008, radius: 27 }),
  approaches: Object.freeze(['north', 'south', 'east', 'west']),
  visualOnly: true
});
let plazaImage;
function getImage(){
  if (!plazaImage && typeof Image !== 'undefined') { plazaImage = new Image(); plazaImage.decoding = 'async'; plazaImage.src = ASSET_URL.href; }
  return plazaImage;
}
export function drawCentralFountainPlazaV2187(ctx, camX=0, camY=0, time=0, night=0){
  if (!ctx || typeof ctx.drawImage !== 'function') return Object.freeze({ drawn:false, reason:'invalid-context' });
  const p=ETRANOM_CENTRAL_FOUNTAIN_PLAZA_V2187, {x,y}=p.center;
  if (x < camX-260 || x > camX+980 || y < camY-260 || y > camY+900) return Object.freeze({drawn:false,reason:'outside-camera'});
  const image=getImage();
  if (!image || !image.complete || !image.naturalWidth) return Object.freeze({drawn:false,reason:'asset-loading'});
  ctx.save();
  // Soft contact shadow keeps the raised stone dais grounded without adding a collision footprint.
  ctx.fillStyle='rgba(5,7,8,.30)'; ctx.beginPath(); ctx.ellipse(x,y+119,174,48,0,0,Math.PI*2); ctx.fill();
  ctx.drawImage(image,x-p.size.width/2,y-p.size.height/2,p.size.width,p.size.height);
  // Restrained water shimmer and warm lantern bounce; the underlying authored fountain remains readable.
  const pulse=(Math.sin(Number(time||0)/540)+1)/2, water=p.waterAccent;
  ctx.save(); ctx.globalAlpha=.12+pulse*.12; ctx.fillStyle='#9de8df'; ctx.shadowColor='#75d8e5'; ctx.shadowBlur=8+night*5;
  ctx.beginPath(); ctx.ellipse(water.x,water.y,water.radius*(.82+pulse*.12),5+pulse*2,0,0,Math.PI*2); ctx.fill(); ctx.restore();
  if (night>.02) {
    const glow=ctx.createRadialGradient(x,y-48,2,x,y-48,126);
    glow.addColorStop(0,`rgba(94,180,196,${.10*night})`); glow.addColorStop(1,'rgba(94,180,196,0)');
    ctx.fillStyle=glow; ctx.fillRect(x-126,y-174,252,252);
  }
  ctx.restore();
  return Object.freeze({drawn:true,version:2187,asset:'central_plaza.png',center:p.center,width:p.size.width,height:p.size.height});
}
export function auditCentralFountainPlazaV2187(){
  const p=ETRANOM_CENTRAL_FOUNTAIN_PLAZA_V2187, errors=[];
  if(p.center.x!==1500||p.center.y!==1050) errors.push('plaza-center-contract-changed');
  if(!(p.size.width>=330&&p.size.width<=420&&p.size.height>=330&&p.size.height<=420)) errors.push('invalid-plaza-size');
  if(p.approaches.length!==4||new Set(p.approaches).size!==4) errors.push('four-approaches-required');
  if(!p.visualOnly) errors.push('plaza-must-remain-visual-only');
  return Object.freeze({ok:errors.length===0,version:2187,phase:5,asset:p.asset,approaches:p.approaches.length,errors:Object.freeze(errors)});
}
if(typeof window!=='undefined'){window.ETRANOM_CENTRAL_FOUNTAIN_PLAZA_V2187=ETRANOM_CENTRAL_FOUNTAIN_PLAZA_V2187;window.ETRANOM_CENTRAL_FOUNTAIN_PLAZA_AUDIT_V2187=auditCentralFountainPlazaV2187();}
