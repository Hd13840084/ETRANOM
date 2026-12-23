/* v279: v273 live faults rechecked on fresh build + Region8 painted.
   Whole-building fade (no horizontal cut), harmonized scale, precise
   body collision, small glued ring, Region8 sheets 368/460. */
window.__monsterPainted.handPaintedSheets=368;
window.__monsterPainted.handPaintedRegions={1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46};
const paintedR8Atlases={};
function paintedR8Atlas(zi){
  if(!paintedR8Atlases[zi])paintedR8Atlases[zi]=loadPlate(new Image(),
    'assets/monsters-r8z'+zi+'-painted-v279.webp?v='+BUILD,'high');
  return paintedR8Atlases[zi]}
const _drawMonsterFull279=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.region!==8||!def.zi||def.slot===undefined)
    return _drawMonsterFull279(def,px,py,size,dir,phase,state,alert);
  const img=paintedR8Atlas(def.zi);
  if(!plateReady(img))
    return _drawMonsterFull279(def,px,py,size,dir,phase,state,alert);
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  let f;
  if(state==='dead'||state==='death')f=11;
  else if(state==='hurt')f=9;
  else if(attacking)f=6+Math.floor((T*2.2%1)*3)%3;
  else if(moving)f=Math.floor((((phase%1)+1)%1)*6)%6;
  else f=10;
  const row=def.slot,drawSize=size*1.22;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.50)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(img,f*192,row*192,192,192,
    -drawSize/2,-drawSize+drawSize*.035,drawSize,drawSize);
  x.restore();return true};
/* hero never semi-transparent outside entrance animation */
const _drawHero279=drawHero;
drawHero=function(alpha){_drawHero279(entranceAnim?alpha:1)};
/* market stall fades whole when hero behind it: body+ring stay visible */
const _drawCityEntity279=drawCityEntity;
drawCityEntity=function(cell,px,py,w,h,rot){
  if(cell===9&&scene==='city'&&hero.y<py+18&&Math.abs(hero.x-px)<w*.88){ /* v290 whole stall fades across its sprite */
    x.save();x.globalAlpha=.60; /* v303 readable stall, hero visible */_drawCityEntity279(cell,px,py,w,h,rot);
    x.restore();return}
  _drawCityEntity279(cell,px,py,w,h,rot)};
/* precise body collision: building body, gate opening only, stall base */
const _solidAt279=solidAt;
solidAt=function(px,py){
  if(scene==='city'){
    /* v283: building collision is the v274 front-wall band only, so the
       yard behind a building stays walkable and the whole-building fade
       keeps the hero visible there; no invisible roof block. */
    /* gate roofs/wall solid; only the arch opening is passable */
    for(const g of GATES){
      const side=g.id==='west'||g.id==='east';
      const along=side?Math.abs(py-g.y):Math.abs(px-g.x);
      const depth=side?Math.abs(px-g.x):Math.abs(py-g.y);
      if(depth<54&&along>=44&&along<104)return true;
      if(depth>=54&&depth<92&&along<104&&
        !colInPoly(px,py,WALL_POLY))return true}
    if(px>1450&&px<1590&&py>1348&&py<1420)return true; /* stall base */
  }
  return _solidAt279(px,py)};
window.__cityFaults279={painted:368,hero:124,npc:124,wholeFade:true,
  buildingBodyCollision:true,gateOpeningOnly:true};
