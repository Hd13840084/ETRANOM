/* v285: flat scene plates are no longer loaded for play.
   v283/v284 removed them from the world renderer, but the old warm-up
   queue and minimap still fetched/decoded the city, settlement and
   region plates (about 0.45-1.2 MB each, six region plates per warm-up).
   That wasted memory/bandwidth on phones and could evict the atlases
   that are actually drawn. The minimap is now a cached schematic built
   from the same live scene data (wall, gates, buildings, centre, boss
   doors, housing districts); it also fixes the old minimap throwing in
   outside-city and boss-room scenes, where settlementPhoto(scene) had
   no settlement to read. Interior photos still warm near an entrance,
   because interiors really draw them. No extra button. */
warmQ.length=0;warmSeen.clear();warmOn=false;
warmScene=function(){};
warmNeighbours=function(){};
startWarm=function(){};
warmNear=function(n){
  if(n&&n.type==='entrance'&&n.b)interiorPhoto(n.b)};

window.__noPlateLoad285={warmPlates:false,minimap:'v309-standalone',interiorWarm:true};
