/* v895 outside-city superb completion: water shores, plaza market
   goods, main-road milestones and every plot front gain separate
   near-only depth entities (approved env sprites) with exact
   footprint collision; water, stall counters, roads, plaza ring,
   plot gate/path and lanes stay open. Static detail is built once
   and culled by distance (FPS); plot-front detail is derived only
   for the 3x3 plots around a point, never all 1000 plots.
   No extra HUD/menu button, no new state, no new SQL.
   Rich-city v291 NOT applied. */
(function(){
  const R895={bench:30,barrel:22,lantern:15,stone:22,flower:12,
    log:34,bush:18,grass:10,pebbles:10};
  const SIZE895={bench:92,barrel:76,lantern:86,stone:82,flower:78,
    log:96,bush:84,grass:76,pebbles:74};
  let static895=null;
  function add895(out,type,x,y,seed){
    out.push({type,x:Math.round(x),y:Math.round(y),
      size:SIZE895[type]||84,r:R895[type]||16,seed:seed||0});
  }
  function build895(){
    if(static895)return static895;
    const out=[];
    /* --- water shores: lake d1, blossom pond d2, sea d6,
       river d7 (bridge deck/rails untouched), sky pond d9 --- */
    const shore=[['bench','lantern'],['flower','stone'],
      ['log','lantern'],['bench','flower'],['stone','lantern'],
      ['flower','bench']];
    for(const d of[1,2,9]){
      const r=districtRect(d);
      const cy=d===1?r.y+1140:d===2?r.y+2020:r.y+7300;
      const rx=d===1?1500:d===2?1300:1200,ry=240,cx=r.x+2048;
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3+(d*.35);
        const x=cx+Math.cos(a)*(rx+110),y=cy+Math.sin(a)*(ry+86);
        if(x<r.x+180||x>r.x+r.w-180)continue;
        add895(out,shore[i][0],x,y,d*31+i*7);
        add895(out,shore[i][1],x+(Math.cos(a)>=0?150:-150),
          y+44,d*37+i*11);
      }
    }
    {const r=districtRect(6),sx=r.x+3950;
     for(let i=0;i<6;i++){
       const y=r.y+900+i*1500;
       add895(out,shore[i][0],sx-150,y,600+i*7);
       add895(out,shore[i][1],sx-300,y+52,640+i*11);
     }}
    {const r=districtRect(7),ry=r.y+1140;
     for(const fx of[.12,.30,.68,.86])for(const side of[-1,1]){
       const x=r.x+r.w*fx;
       if(Math.abs(x-(r.x+2000))<420)continue; /* bridge clear */
       add895(out,side<0?'bench':'flower',x,ry+side*252,700+fx*100+side);
       add895(out,'lantern',x+150,ry+side*252,760+fx*100+side);
     }}
    /* --- plaza market goods beside each real stall, tangential
       sides only: counter, keeper and plaza ring stay open --- */
    const goods=[['barrel','flower'],['flower','barrel'],
      ['barrel','stone'],['stone','flower']];
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const sx=OUT_W/2+Math.cos(a)*520,sy=OUT_H/2+Math.sin(a)*360;
      const tx=-Math.sin(a),ty=Math.cos(a);
      for(const side of[-1,1]){
        const type=goods[i%4][side<0?0:1];
        add895(out,type,sx+tx*178*side,sy+ty*120*side+34,800+i*13+side);
      }
    }
    /* fountain ring lantern/flower pairs on the stone ring */
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+Math.PI/4;
      add895(out,'lantern',OUT_W/2+Math.cos(a)*330,
        OUT_H/2+78+Math.sin(a)*190,900+i*7);
      add895(out,'flower',OUT_W/2+Math.cos(a)*430,
        OUT_H/2+78+Math.sin(a)*250,940+i*7);
    }
    /* --- main cross-road milestones: sparse lantern/stone pairs
       offset from the road centre, road itself fully open --- */
    for(let y=1400;y<OUT_H-900;y+=2400){
      if(Math.abs(y-OUT_H/2)<900)continue;
      if(Math.abs(y-(OUT_H-420))<700)continue; /* return gate clear */
      if(Math.abs(y-(OUT_H-1080))<560)continue; /* workshop clear */
      add895(out,'lantern',OUT_W/2-215,y,1000+y/100);
      add895(out,'stone',OUT_W/2+215,y+90,1100+y/100);
    }
    for(let x=1400;x<OUT_W-900;x+=2400){
      if(Math.abs(x-OUT_W/2)<900)continue;
      add895(out,'lantern',x,OUT_H/2-215,1200+x/100);
      add895(out,'flower',x+90,OUT_H/2+215,1300+x/100);
    }
    static895=out;return out;
  }
  /* plot-front detail for the 3x3 plots around a point only:
     lantern + flower/stone outside the fence corners, gate gap
     and stone path centre stay open, lane stays walkable */
  function plotDetail895(px,py){
    const out=[];
    if(typeof plotAt!=='function'||typeof plotPos!=='function')
      return out;
    const pq=plotAt(px,py);if(!pq)return out;
    for(let dd=-1;dd<=1;dd++)for(let pp=-1;pp<=1;pp++){
      const col=((pq.plot-1)%10)+pp,row=Math.floor((pq.plot-1)/10)+dd;
      if(col<0||col>9||row<0||row>9)continue;
      const p=row*10+col+1,q=plotPos(pq.district,p);
      add895(out,'lantern',q.x-196,q.y+178,pq.district*100+p);
      add895(out,p%2?'flower':'stone',q.x+196,q.y+178,
        pq.district*200+p);
    }
    return out;
  }
  function near895(px,py,rad){
    return build895().filter(p=>
      Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)
      .concat(plotDetail895(px,py));
  }
  const prevDepth895=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth895?prevDepth895():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near895(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid895=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near895(px,py,90))
        if(Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid895(px,py);
  };
  if(typeof window!=='undefined')window.__outsideWaterMarket895={
    waterShores:[1,2,6,7,9],marketGoods:16,fountainRing:8,
    roadMilestones:true,plotFrontDetail:true,staticCached:true,
    depthEntities:true,footprintCollision:true,pathsOpen:true,
    extraButton:false,newSql:false,
    detail:()=>build895(),plotDetail:plotDetail895,near:near895};
})();
