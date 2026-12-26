/* v1445 item8 whole-world upgrade, settlements section (five approved
   designs 2026-12-26 13:54 Tehran): Ash City buildings already draw as
   separate volumetric kit sprites (v1392), but settlement buildings
   were plate-only: drawBuildingFront fell back to repainting a slice
   of the settlement plate, so the 16 settlement buildings had no
   separate body, no contact shadow of their own and no hero-behind
   fade. Now each settlement building draws as its own volumetric
   sprite cut from the approved building-kit atlas (roof + front/side
   walls + entrance), anchored on its measured footprint fp with
   contact shadow, depth entity at b.y+72 (same pass as city),
   hero-behind fade .42, warm window glow breathing near hero.
   Collision unchanged: solidAt footprint rect fp..b.y-6 already
   matches the visible body, entrance lane south of b.y stays open.
   Honest scope: ground/plate preserved not repainted, sprites are
   kit variants per building role, live visual proof owed. No FPS
   work, no SQL, Eron untouched. */
(function(root){'use strict';
const SPR={forge:[0,0,351,525],temple:[355,0,395,485],guild:[754,0,380,445],
 market:[1138,0,405,337],house:[1547,0,358,279],'house-blue':[0,529,358,279],
 'house-green':[362,529,358,279],'house-red':[724,529,358,279],
 'house-purple':[1086,529,358,279],'house-gold':[1448,529,358,279]};
const ROLE={'grain-mill':'house-gold','grain-bakery':'house-red',
 'grain-granary':'market','grain-farmhouse':'house','grain-herbhouse':'house-green',
 'grain-barn':'house-blue','root-hunters':'house-green','root-sawmill':'forge',
 'root-carpenter':'house','root-apiary':'house-gold','root-herbalist':'house-purple',
 'iron-smelter':'forge','iron-mine':'temple','iron-stonecutter':'house-blue',
 'iron-hall':'guild','iron-cartwright':'market'};
const SETTLE={grainfield:1,rootwood:1,ironhollow:1};
const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
const ready=()=>atlas.complete&&atlas.naturalWidth>0;
let glowCv=null;
function glow(cx,cy,r,alpha){
 if(!glowCv){glowCv=document.createElement('canvas');
  glowCv.width=glowCv.height=128;
  const g=glowCv.getContext('2d');
  const gr=g.createRadialGradient(64,64,4,64,64,64);
  gr.addColorStop(0,'rgba(255,205,110,1)');
  gr.addColorStop(1,'rgba(255,205,110,0)');
  g.fillStyle=gr;g.fillRect(0,0,128,128)}
 x.save();x.globalCompositeOperation='lighter';
 x.globalAlpha=alpha;
 x.drawImage(glowCv,cx-r,cy-r,r*2,r*2);x.restore()}
function spriteFor(b){return ROLE[b.id]||null}
function drawFront(b){
 const name=spriteFor(b);if(!name||!ready())return false;
 const s=SPR[name],f=b.fp||[b.x-150,b.x+150,b.y-200];
 const w=Math.min(460,(f[1]-f[0])*1.18),h=w*s[3]/s[2],baseY=b.y+66,ins=3;
 const behind=hero.y<baseY-10&&hero.y>b.y-200&&
  hero.x>b.x-w*.40&&hero.x<b.x+w*.40;
 x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
 x.ellipse(b.x,baseY+4,w*.40,13,0,0,7);x.fill();
 x.globalAlpha=behind?.42:1;
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
 x.drawImage(atlas,s[0]+ins,s[1]+ins,s[2]-ins*2,s[3]-ins*2,
  b.x-w/2,baseY-h,w,h);
 x.globalAlpha=1;
 if(Math.abs(hero.x-b.x)<560&&Math.abs(hero.y-b.y)<560)
  glow(b.x,baseY-70,150,.10+.035*Math.sin(T*7+b.x));
 return true}
const prevFront=typeof drawBuildingFront==='function'?drawBuildingFront:null;
drawBuildingFront=function(b,photo,mw,mh){
 if(typeof scene!=='undefined'&&SETTLE[scene]&&drawFront(b))return;
 if(prevFront)return prevFront(b,photo,mw,mh)};
root.__worldSettlementBuildings1445={buildings:Object.keys(ROLE).length,
 sprites:Object.keys(SPR).length,separateEntities:true,contactShadow:true,
 heroBehindFade:true,entranceLaneOpen:true,plateRepainted:false,
 liveProven:false,spriteFor,drawFront,ready};
})(typeof window!=='undefined'?window:globalThis);
