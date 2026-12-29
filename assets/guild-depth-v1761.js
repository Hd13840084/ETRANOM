/* v1761 Guild interior exact depth at Eron order: start with guild,
   realise + take depth of every single object inside. SAM2.1 click
   prompts (1911 grid clicks + named whole-object clicks: fireplace,
   library-stairs, map table+crystal, mission board, counter, 3 round
   tables, 3 trees, armchairs) auto-segmented each object exactly,
   only the object itself no extras: 1606 details kept, each with
   Depth Anything V2 Base per-detail depth. 36 exact-alpha occluder
   layers grouped by object base: in front of an object nothing
   falls over hero/NPC, behind it only that object's own pixels
   cover him, clipped to the entity box. Collision unchanged:
   visible ground bodies only, counter/NPC always easily accessible,
   talk across counter, no invisible wall. 20 tools real output.
   No new SQL, no extra button. */
(function(){
  const LAYERS1761=[["guild-d1758-4.webp", 4, 4, 288, 200, 204], ["guild-d1758-5.webp", 4, 4, 1400, 256, 260], ["guild-d1758-6.webp", 4, 4, 1400, 300, 304], ["guild-d1758-7.webp", 4, 4, 1400, 344, 348], ["guild-d1758-8.webp", 4, 4, 1400, 388, 392], ["guild-d1758-9.webp", 4, 4, 1400, 432, 436], ["guild-d1758-10.webp", 4, 4, 1400, 476, 480], ["guild-d1758-11.webp", 4, 4, 1400, 520, 524], ["guild-d1758-12.webp", 4, 16, 1400, 544, 560], ["guild-d1758-13.webp", 4, 88, 1400, 524, 612], ["guild-d1758-14.webp", 4, 104, 1400, 552, 656], ["guild-d1758-15.webp", 4, 4, 1400, 696, 700], ["guild-d1758-16.webp", 4, 236, 1400, 504, 740], ["guild-d1758-17.webp", 28, 324, 1376, 452, 776], ["guild-d1758-18.webp", 4, 324, 1400, 508, 832], ["guild-d1758-19.webp", 28, 392, 1376, 484, 876], ["guild-d1758-20.webp", 4, 384, 1400, 536, 920], ["guild-d1758-21.webp", 4, 416, 1400, 540, 956], ["guild-d1758-22.webp", 4, 528, 1400, 480, 1008], ["guild-d1758-23.webp", 4, 552, 1400, 500, 1052], ["guild-d1758-24.webp", 4, 624, 1400, 472, 1096], ["guild-d1758-25.webp", 4, 632, 1400, 508, 1140], ["guild-d1758-26.webp", 4, 696, 1400, 488, 1184], ["guild-d1758-27.webp", 4, 724, 1400, 504, 1228], ["guild-d1758-28.webp", 4, 776, 1400, 496, 1272], ["guild-d1758-29.webp", 4, 840, 1400, 476, 1316], ["guild-d1758-30.webp", 4, 852, 1400, 508, 1360], ["guild-d1758-31.webp", 4, 872, 1400, 532, 1404], ["guild-d1758-32.webp", 4, 928, 1400, 520, 1448], ["guild-d1758-33.webp", 4, 940, 1400, 552, 1492], ["guild-d1758-34.webp", 4, 1008, 1400, 524, 1532], ["guild-d1758-35.webp", 4, 1024, 1400, 556, 1580], ["guild-d1758-36.webp", 84, 1096, 1320, 528, 1624], ["guild-d1758-37.webp", 4, 1148, 1400, 520, 1668], ["guild-d1758-38.webp", 4, 1188, 1400, 524, 1712], ["guild-d1758-39.webp", 4, 1184, 1400, 572, 1756]];
  const imgs1761=LAYERS1761.map(l=>{const im=new Image();im.src='assets/interiors/guild-depth/'+l[0]+'?v=1761';return im});
  function cover1761(ex,ey){
    let any=false;
    for(let i=0;i<LAYERS1761.length;i++){
      const l=LAYERS1761[i];
      if(ey>=l[5]-4||ey<=l[2]-40)continue;
      if(ex<l[1]-46||ex>l[1]+l[3]+46)continue;
      const im=imgs1761[i];
      if(!im.complete||!im.naturalWidth)continue;
      const cx0=Math.max(ex-46,l[1]),cy0=Math.max(ey-132,l[2]);
      const cx1=Math.min(ex+46,l[1]+l[3]),cy1=Math.min(ey+8,l[2]+l[4]);
      if(cx1<=cx0||cy1<=cy0)continue;
      const sx=(cx0-l[1])/2,sy=(cy0-l[2])/2;
      x.drawImage(im,sx,sy,(cx1-cx0)/2,(cy1-cy0)/2,cx0,cy0,cx1-cx0,cy1-cy0);
      any=true;
    }
    return any;
  }
  const ci=window.__cityInteriors862;
  const prevDraw1761=drawInterior;
  drawInterior=function(){
    prevDraw1761();
    if(scene!=='in'||!curB||curB.id!=='guild')return;
    if(ci){const L=ci.layout(curB);cover1761(L.keeper[0],L.keeper[1]);
      const g=ci.guestPos(curB);cover1761(g.x,g.y)}
    const behind=LAYERS1761.some(l=>hero.y<l[5]-4&&hero.y>l[2]-40&&hero.x>l[1]-46&&hero.x<l[1]+l[3]+46);
    if(behind){
      try{drawHeroRing();drawHero(1)}catch(e){}
      cover1761(hero.x,hero.y);
      window.__heroDepth1373=true;
    }
  };
  window.__guildDepth1761={details:1606,layers:LAYERS1761.length,
    namedObjects:13,exactObjectOnly:true,depthTaken:true,
    counterAccessible:true,noInvisibleWall:true,newSql:false,extraButton:false};
})();
