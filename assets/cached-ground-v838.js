/* v838 cached outside ground: district ground + lanes + main roads
   were redrawn procedurally every frame (thousands of ellipses and
   strokes over the camera chunk) — a real FPS cost outside city.
   Now ground+roads render once per 1024px chunk into an offscreen
   canvas (LRU 6) and each frame only blits the visible chunks 1:1.
   Water stays animated per frame over the cache; plots, fences,
   houses, landmarks, entities and collision untouched. The cached
   picture is exactly the same drawing, just not repeated.
   Rich-city v291 NOT applied. No extra button. No new SQL. */
(function(){
  if(typeof drawGround!=='function'||typeof drawRoads!=='function')
    return;
  const CH=1024,PAD=96,cache=new Map();
  const origGround=drawGround,origRoads=drawRoads;
  let roadsDone=false;
  function chunk(cx,cy){
    const key=cx+','+cy;
    let c=cache.get(key);
    if(c){cache.delete(key);cache.set(key,c);return c}
    c=document.createElement('canvas');
    c.width=c.height=CH+PAD*2;
    const g=c.getContext('2d');
    const prevX=x;x=g;
    g.translate(-(cx-PAD),-(cy-PAD));
    try{
      origGround(cx-PAD,cy-PAD,cx+CH+PAD,cy+CH+PAD);
      origRoads(cx-PAD,cy-PAD,cx+CH+PAD,cy+CH+PAD);
    }finally{x=prevX}
    cache.set(key,c);
    while(cache.size>6)cache.delete(cache.keys().next().value);
    return c;
  }
  drawGround=function(vx0,vy0,vx1,vy1){
    roadsDone=true;
    x.imageSmoothingEnabled=false;
    for(let cx=Math.floor(vx0/CH)*CH;cx<vx1;cx+=CH)
      for(let cy=Math.floor(vy0/CH)*CH;cy<vy1;cy+=CH)
        x.drawImage(chunk(cx,cy),cx-PAD,cy-PAD);
    x.imageSmoothingEnabled=true;
  };
  drawRoads=function(vx0,vy0,vx1,vy1){
    if(roadsDone){roadsDone=false;return}
    origRoads(vx0,vy0,vx1,vy1);
  };
  window.__cachedGround838={regionPlatesCached:true,
    outsideChunksCached:true,chunk:CH,lru:6,waterAnimated:true,
    collisionUntouched:true,richCityV291Applied:false,
    newSql:false,extraButton:false};
})();
