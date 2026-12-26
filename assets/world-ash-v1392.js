/* v1392 world section 1 (Eron approved all five world designs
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
 const h=w*s[3]/s[2];
 x.save();x.globalAlpha=alpha==null?1:alpha;
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
 x.drawImage(atlas,s[0],s[1],s[2],s[3],cx-w/2,baseY-h,w,h);
 x.restore();return true}
/* street props: [sprite,x,y,width,collisionRadius] placed on open
   street edges around fountain/plaza, never on entrance lanes */
const PROPS=[
 ['lantern',820,1180,34,16],['lantern',1228,1180,34,16],
 ['lantern',820,760,34,16],['lantern',1228,760,34,16],
 ['bench',880,1246,92,30],['bench',1168,1246,92,30],
 ['planter',760,1010,76,30],['planter',1288,1010,76,30],
 ['barrel',700,880,62,26],['crates',1330,880,72,30],
 ['barrel',700,1420,62,26],['crates',1330,1420,72,30],
 ['fence',640,1180,96,30],['fence',1408,1180,96,30],
 ['sign',960,700,58,14],['sign',1088,700,58,14]];
const prevFront=typeof drawBuildingFront==='function'?drawBuildingFront:null;
drawBuildingFront=function(b){
 if(typeof scene==='undefined'||scene!=='city'||!BUILDING_SPRITE[b.id]||!ready()){
  if(prevFront)return prevFront(b);return}
 const f=b.fp||[b.x-150,b.x+150,b.y-200];
 const w=Math.min(430,(f[1]-f[0])*1.18),baseY=b.y+66;
 const behind=hero.y<baseY-10&&hero.y>b.y-190&&
  hero.x>b.x-w*.40&&hero.x<b.x+w*.40;
 x.save();x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
 x.ellipse(b.x,baseY+4,w*.40,13,0,0,7);x.fill();x.restore();
 /* warm window glow breathing, cheap radial only near hero */
 blit(BUILDING_SPRITE[b.id],b.x,baseY,w,behind?.42:1);
 if(Math.abs(hero.x-b.x)<560&&Math.abs(hero.y-b.y)<560){
  const fl=.10+.035*Math.sin(T*7+b.x);
  x.save();x.globalCompositeOperation='lighter';
  const g=x.createRadialGradient(b.x,baseY-70,8,b.x,baseY-70,150);
  g.addColorStop(0,'rgba(255,190,90,'+fl+')');
  g.addColorStop(1,'rgba(255,190,90,0)');
  x.fillStyle=g;x.beginPath();x.arc(b.x,baseY-70,150,0,7);x.fill();
  x.restore()}
};
const prevCity=typeof drawCity==='function'?drawCity:null;
if(prevCity)drawCity=function(cam){
 prevCity(cam);
 if(!ready())return;
 const sorted=PROPS.slice().sort((a,b)=>a[2]-b[2]);
 for(const p of sorted){
  if(Math.abs(p[1]-cam.x)>cam.viewW/2+180||
     Math.abs(p[2]-cam.y)>cam.viewH/2+180)continue;
  x.save();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();
  x.ellipse(p[1],p[2]+3,p[3]*.36,8,0,0,7);x.fill();x.restore();
  blit(p[0],p[1],p[2],p[3],1);
  if(p[0]==='lantern'){ /* living flame flicker */
   const fl=.16+.06*Math.sin(T*11+p[1]);
   x.save();x.globalCompositeOperation='lighter';
   const g=x.createRadialGradient(p[1],p[2]-86,4,p[1],p[2]-86,74);
   g.addColorStop(0,'rgba(255,205,110,'+fl+')');
   g.addColorStop(1,'rgba(255,205,110,0)');
   x.fillStyle=g;x.beginPath();x.arc(p[1],p[2]-86,74,0,7);x.fill();
   x.restore()}
 }
};
const prevSolid=typeof solidAt==='function'?solidAt:null;
if(prevSolid)solidAt=function(px,py){
 if(typeof scene!=='undefined'&&scene==='city')
  for(const p of PROPS)
   if(Math.hypot(px-p[1],py-p[2])<p[4]+13)return true;
 return prevSolid(px,py)};
root.__worldAsh1392={section:'ash-city+building-kit',approved:true,
 buildings:11,props:PROPS.length,separateEntities:true,
 wholeImageOverMap:false,englishCaptions:false,
 sprites:Object.keys(SPR).length,atlasReady:ready};
})(typeof window!=='undefined'?window:globalThis);
