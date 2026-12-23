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
  if(nearest)label(typeof entranceX==='function'?entranceX(b):b.x,b.y+118,b.icon+' '+b.name,b.acc) /* v553 building plate at entrance front, not roof */};
window.__singleBuilding286={city:11,settlements:16,bodiesPerBuilding:1,
  flatPhoto:false,photoStrip:false,multipartBase:false,
  directionalShadowPolygon:false,contactShadows:1};
