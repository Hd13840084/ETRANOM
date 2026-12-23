/* v279: v273 live faults rechecked on fresh build + Region8 painted.
   Whole-building fade (no horizontal cut), harmonized scale, precise
   body collision, small glued ring, Region8 painted sheets are dispatched by v306 unified loader. */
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
