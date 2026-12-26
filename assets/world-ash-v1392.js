/* v1393 live v1392 faults at root: prop collision is an exact
   ellipse matching the visible body (circle r+13 let the hero stand
   ON fence/planter edges), props are depth-sorted entities exported
   to the city pass (painted after the hero before, covering his
   feet), hero ring fades with the hero behind a building instead of
   floating full-bright on the faded roof, glow is one pre-rendered
   sprite (per-frame createRadialGradient per building/lantern was a
   city FPS cost), sprite source inset 3px cuts atlas border fringe
   (black specks near barrels; every crop touches its rect border).
   v1392 world section 1 (Eron approved all five world designs
   2026-12-26 13:54 Tehran): Ash City + building kit applied as real
   separate sprite entities extracted from the approved building-kit
   design sheet (flood-fill alpha cut, never the whole image laid over
   the map, no English captions). Each of the 11 Ash City buildings is
   one volumetric sprite (roof + front/side walls + entrance steps +
   lanterns) anchored on its measured footprint with contact shadow;
   hero-behind fade keeps the hero readable. Street props (lantern,
   barrel, crates, bench, planter, fence, sign, awning) are separate
   placed entities with exact circle collision matching their visible
   bodies. One drawImage per entity, atlas decoded once: FPS cost is
   lower than the old multi-piece building chain. Interiors,
   settlements/houses and Region 1 follow in chained stages.
   No SQL, checker/Eron hero untouched, no extra button. */
(function(root){'use strict';
const SPR={forge:[0,0,351,525],temple:[355,0,395,485],guild:[754,0,380,445],
 market:[1138,0,405,337],house:[1547,0,358,279],'house-blue':[0,529,358,279],
 'house-green':[362,529,358,279],'house-red':[724,529,358,279],
 'house-purple':[1086,529,358,279],'house-gold':[1448,529,358,279],
 door:[1810,529,91,136],roof:[0,812,210,121],lantern:[214,812,36,115],
 sign:[254,812,73,110],crates:[331,812,81,105],awning:[416,812,150,105],
 barrel:[570,812,86,100],fence:[660,812,96,81],planter:[760,812,78,72],
 bench:[842,812,95,50]};
const BUILDING_SPRITE={guild:'guild',smith:'forge',temple:'temple',
 market:'market',pvp:'house-red',inn:'house-blue',alch:'house-green',
 clinic:'house',ench:'house-purple',guard:'house-gold',stable:'house'};
const atlas=new Image();atlas.src='assets/world-kit-v1392.webp?v=1392';
const ready=()=>atlas.complete&&atlas.naturalWidth>0;
function blit(name,cx,baseY,w,alpha){
 const s=SPR[name];if(!s||!ready())return false;
 const h=w*s[3]/s[2],ins=3; /* v1393 fringe1393 atlas border fringe cut */
 x.globalAlpha=alpha==null?1:alpha;
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
 x.drawImage(atlas,s[0]+ins,s[1]+ins,s[2]-ins*2,s[3]-ins*2,
  cx-w/2,baseY-h,w,h);
 x.globalAlpha=1;return true}
/* v1393 fps1393 one pre-rendered glow sprite, alpha flicker only */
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
/* street props: [sprite,x,y,width,collisionRadius] placed on open
   street edges around fountain/plaza, never on entrance lanes */
const PROPS=[ /* [sprite,x,y,width,collisionRx,collisionRy] v1393 exact ellipse = visible body footprint */
 ['lantern',820,1180,34,15,10],['lantern',1228,1180,34,15,10],
 ['lantern',820,760,34,15,10],['lantern',1228,760,34,15,10],
 ['bench',880,1246,92,46,15],['bench',1168,1246,92,46,15],
 ['planter',760,1010,76,38,17],['planter',1288,1010,76,38,17],
 ['barrel',700,880,62,30,15],['crates',1330,880,72,36,17],
 ['barrel',700,1420,62,30,15],['crates',1330,1420,72,36,17],
 ['fence',640,1180,96,48,15],['fence',1408,1180,96,48,15],
 ['sign',960,700,58,15,10],['sign',1088,700,58,15,10]];
const prevFront=typeof drawBuildingFront==='function'?drawBuildingFront:null;
drawBuildingFront=function(b){
 if(typeof scene==='undefined'||scene!=='city'||!BUILDING_SPRITE[b.id]||!ready()){
  if(prevFront)return prevFront(b);return}
 const f=b.fp||[b.x-150,b.x+150,b.y-200];
 const w=Math.min(430,(f[1]-f[0])*1.18),baseY=b.y+66;
 const behind=hero.y<baseY-10&&hero.y>b.y-190&&
  hero.x>b.x-w*.40&&hero.x<b.x+w*.40;
 x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
 x.ellipse(b.x,baseY+4,w*.40,13,0,0,7);x.fill();
 /* warm window glow breathing, cheap radial only near hero */
 blit(BUILDING_SPRITE[b.id],b.x,baseY,w,behind?.42:1);
 if(Math.abs(hero.x-b.x)<560&&Math.abs(hero.y-b.y)<560)
  glow(b.x,baseY-70,150,.10+.035*Math.sin(T*7+b.x));
};
/* v1393 props exported as depth-sorted entities for the city pass;
   one drawImage per prop, contact shadow seated at its base. */
root.__worldProps1393=PROPS.map(p=>({name:p[0],x:p[1],y:p[2],w:p[3]}));
root.__drawWorldProp1393=function(p){
 if(!ready())return;
 x.fillStyle='rgba(0,0,0,.28)';x.beginPath();
 x.ellipse(p.x,p.y+3,p.w*.36,8,0,0,7);x.fill();
 blit(p.name,p.x,p.y,p.w,1);
 if(p.name==='lantern') /* living flame flicker, sprite alpha only */
  glow(p.x,p.y-86,74,.16+.06*Math.sin(T*11+p.x));
};
/* v1393 ring1393 hero ring depth-fades with the hero behind a
   building (same behind test as the building fade), never full
   bright floating on the faded roof; label stays readable on top. */
const prevRing=typeof drawHeroRing==='function'?drawHeroRing:null;
if(prevRing)drawHeroRing=function(){
 let behind=false;
 if(typeof scene!=='undefined'&&scene==='city'&&typeof B!=='undefined')
  for(const b of B){if(!BUILDING_SPRITE[b.id])continue;
   const f=b.fp||[b.x-150,b.x+150,b.y-200];
   const w=Math.min(430,(f[1]-f[0])*1.18),baseY=b.y+66;
   if(hero.y<baseY-10&&hero.y>b.y-190&&
      hero.x>b.x-w*.40&&hero.x<b.x+w*.40){behind=true;break}}
 root.__heroBehind1393=behind;
 if(behind){x.save();x.globalAlpha=.30;prevRing();x.restore()}
 else prevRing();
};
const prevSolid=typeof solidAt==='function'?solidAt:null;
if(prevSolid)solidAt=function(px,py){
 if(typeof scene!=='undefined'&&scene==='city')
  for(const p of PROPS){ /* v1393 exact ellipse, hero feet stop beside the visible body, never on top; behind-lane north of a fence stays open */
   const ex=(px-p[1])/(p[4]+9),ey=(py-p[2])/(p[5]+9);
   if(ex*ex+ey*ey<1)return true}
 return prevSolid(px,py)};
root.__worldAsh1393={version:'v1393',propCollision:'ellipse',ringFade:true,glowSprite:true};
root.__worldAsh1392={section:'ash-city+building-kit',approved:true,
 buildings:11,props:PROPS.length,separateEntities:true,
 wholeImageOverMap:false,englishCaptions:false,
 sprites:Object.keys(SPR).length,atlasReady:ready};
})(typeof window!=='undefined'?window:globalThis);
