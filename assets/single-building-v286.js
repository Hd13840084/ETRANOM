/* v286: one building, one body.
   Eron reported every building looked like two buildings stacked.
   The old render chain still had several possible body paths
   (flat-photo front strip, multipart base, procedural fallback and
   painted sprite) selected through layered overrides, plus a large
   directional shadow polygon that could read as a second dark body.
   This final renderer bypasses that chain for Ash City and the three
   settlements: the label entity draws no body, and the front entity
   draws exactly one painted sprite, or exactly one procedural body
   while that atlas is loading. One soft contact shadow only.
   No flat photo, no photo strip, no second shadow/body. */
drawBuilding=function(b,nearest){
  if(nearest)label(b.x,b.y-196,b.icon+' '+b.name,b.acc)};
drawBuildingFront=function(b){
  const city=scene==='city'&&CITY_BUILDING_CELL[b.id]!==undefined;
  const settle=!!SETTLEMENTS[scene]&&
    SETTLE_BUILDING_CELL[b.id]!==undefined;
  if(!city&&!settle)return;
  const atlas=city?cityBuildingsAtlas:settlementBuildingsAtlas;
  if(!plateReady(atlas)){drawBuildingFallback(b);return}
  const cell=city?CITY_BUILDING_CELL[b.id]:SETTLE_BUILDING_CELL[b.id];
  const box=cityBuildingBox(b),f=b.fp;
  const behind=hero.y<box.baseY+18&&hero.x>box.x-18&&hero.x<box.x+box.w+18; /* v290 sprite box, not narrower footprint: no head/feet-only occlusion */
  x.save();
  x.fillStyle='rgba(0,0,0,.22)';
  x.beginPath();
  x.ellipse(b.x,box.baseY+5,box.w*.44,13,0,0,7);
  x.fill();
  if(behind)x.globalAlpha=.58; /* v303 readable building, hero visible */ /* whole building fades, hero stays visible */
  x.imageSmoothingEnabled=true;
  x.imageSmoothingQuality='low';
  x.drawImage(atlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,
    box.x,box.y,box.w,box.h);
  x.restore()};
window.__singleBuilding286={city:11,settlements:16,bodiesPerBuilding:1,
  flatPhoto:false,photoStrip:false,multipartBase:false,
  directionalShadowPolygon:false,contactShadows:1};
