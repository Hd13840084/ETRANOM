/* v896 outside-city superb completion: the world edge is no longer
   an invisible wall, every district lane band carries its own
   identity, district borders on the main road are marked, empty
   plots show survey detail inside their fence and an active own
   construction site gains material piles in its yard corners.
   Everything is a separate near-only depth entity (approved env
   sprites) with exact footprint collision; soft ground detail
   (grass/flower/pebbles) never blocks. Roads, lanes, plot gates,
   stone paths, the return-gate centre and water stay open.
   Static detail is built once into a spatial grid (FPS); boundary,
   empty-plot and construction detail are derived only around the
   point asked about, never for all 1000 plots. No extra HUD/menu
   button, no new state, no new SQL. Rich-city v291 NOT applied. */
(function(){
  const R896={bench:30,barrel:22,lantern:15,stone:22,log:34,
    bush:18,fence:30,oak:24,pine:22,stump:30,
    flower:0,grass:0,pebbles:0};
  const SIZE896={bench:92,barrel:76,lantern:86,stone:82,log:96,
    bush:84,fence:118,oak:150,pine:150,stump:84,
    flower:78,grass:76,pebbles:74};
  function add896(out,type,x,y,seed){
    out.push({type,x:Math.round(x),y:Math.round(y),
      size:SIZE896[type]||84,r:R896[type]||0,seed:seed||0});
  }
  /* district lane identity pairs, in the open horizontal lane bands
     between plot rows (rows 3/6/9 keep clear of lake, blossom pond,
     river and sky pond), offset from the narrow vertical lanes */
  const LANE896=[['log','flower'],['flower','bush'],
    ['stone','pebbles'],['stone','log'],['grass','flower'],
    ['log','stone'],['bench','flower'],['stone','lantern'],
    ['flower','grass'],['stone','lantern']];
  let static896=null,grid896=null;
  function build896(){
    if(static896)return static896;
    const out=[];
    for(let d=1;d<=10;d++){
      const r=districtRect(d),pair=LANE896[d-1];
      for(const row of[3,6,9])for(const col of[1,4,7]){
        if(d===6&&row===9&&col===4)continue; /* harbour pier clear */
        const x=r.x+320+col*380,y=r.y+260+row*880;
        add896(out,pair[0],x-150,y,d*1000+row*37+col*7);
        add896(out,pair[1],x+150,y,d*1000+row*41+col*11);
      }
    }
    /* district borders where the main east-west road crosses them:
       marked pairs offset from the road, road centre fully open */
    for(const bx of[4096,8192,12288,16384]){
      add896(out,'lantern',bx-90,OUT_H/2-215,bx/64);
      add896(out,'stone',bx+90,OUT_H/2-215,bx/64+3);
      add896(out,'stone',bx-90,OUT_H/2+215,bx/64+5);
      add896(out,'lantern',bx+90,OUT_H/2+215,bx/64+7);
    }
    /* south approach between job tower, return gate and workshop:
       pairs flank the road, tower/workshop/gate bodies untouched */
    add896(out,'lantern',OUT_W/2-215,OUT_H-760,8961);
    add896(out,'flower',OUT_W/2+215,OUT_H-760,8962);
    add896(out,'bench',OUT_W/2-215,OUT_H-1450,8963);
    add896(out,'stone',OUT_W/2+215,OUT_H-1450,8964);
    static896=out;
    grid896=new Map();
    for(const p of out){
      const k=Math.floor(p.x/1000)+'_'+Math.floor(p.y/1000);
      if(!grid896.has(k))grid896.set(k,[]);
      grid896.get(k).push(p);
    }
    return out;
  }
  function staticNear896(px,py,rad){
    build896();const out=[];
    for(let gx=Math.floor((px-rad)/1000);
        gx<=Math.floor((px+rad)/1000);gx++)
      for(let gy=Math.floor((py-rad)/1000);
          gy<=Math.floor((py+rad)/1000);gy++){
        const cell=grid896.get(gx+'_'+gy);if(!cell)continue;
        for(const p of cell)
          if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
      }
    return out;
  }
  /* visible world boundary: hedge/fence/stone/lantern segments just
     inside the solid edge, derived only along the edge near a point;
     the return-gate centre on the south edge stays open */
  const EDGE896=['fence','bush','stone','lantern'];
  function boundary896(px,py){
    const out=[],step=180,span=1320;
    const seg=(fixed,along,vertical)=>{
      const start=Math.round((along-span)/step)*step;
      for(let a=start;a<=along+span;a+=step){
        if(a<step||a>(vertical?OUT_H:OUT_W)-step)continue;
        const x=vertical?fixed:a,y=vertical?a:fixed;
        if(!vertical&&fixed>OUT_H/2&&Math.abs(x-OUT_W/2)<420)
          continue; /* return gate centre open */
        add896(out,EDGE896[Math.abs(Math.round(a/step))%4],
          x,y,Math.round(a/step)*3+(vertical?fixed:fixed/10));
      }
    };
    if(px<1700)seg(110,py,true);
    if(px>OUT_W-1700)seg(OUT_W-110,py,true);
    if(py<1700)seg(110,px,false);
    if(py>OUT_H-1700)seg(OUT_H-110,px,false);
    return out;
  }
  /* occupancy map cached by array identity (FPS), like v892 */
  let occArr896=null,occMap896=new Map();
  function occ896(d,p){
    const arr=typeof outsidePlots!=='undefined'?outsidePlots:[];
    if(occArr896!==arr){
      occArr896=arr;
      occMap896=new Map(arr.map(v=>[v.district+'_'+v.plot,v]));
    }
    return occMap896.get(d+'_'+p);
  }
  /* empty-plot survey detail + own construction material piles,
     derived for the 3x3 plots around a point only; gate gap and
     stone path centre stay open, sign post untouched */
  function plotDetail896(px,py){
    const out=[];
    if(typeof plotAt!=='function'||typeof plotPos!=='function')
      return out;
    const pq=plotAt(px,py);if(!pq)return out;
    const mine=typeof myPlot==='function'?myPlot():null;
    const build=typeof S!=='undefined'?S.houseBuild:null;
    for(let dd=-1;dd<=1;dd++)for(let pp=-1;pp<=1;pp++){
      const col=((pq.plot-1)%10)+pp,row=Math.floor((pq.plot-1)/10)+dd;
      if(col<0||col>9||row<0||row>9)continue;
      const p=row*10+col+1,q=plotPos(pq.district,p);
      const isMine=mine&&mine.district===pq.district&&mine.plot===p;
      const building=isMine&&build&&!build.complete&&build.type;
      if(building){
        add896(out,'log',q.x-128,q.y+128,pq.district*300+p);
        add896(out,'barrel',q.x+104,q.y+140,pq.district*310+p);
        add896(out,'stone',q.x-128,q.y-128,pq.district*320+p);
        add896(out,'lantern',q.x+128,q.y-128,pq.district*330+p);
        continue;
      }
      if(occ896(pq.district,p))continue;
      if(isMine&&mine.type>0)continue;
      add896(out,'grass',q.x-128,q.y-128,pq.district*100+p);
      add896(out,'pebbles',q.x+128,q.y-128,pq.district*110+p);
      add896(out,'stone',q.x-128,q.y+128,pq.district*120+p);
      add896(out,'flower',q.x+104,q.y+140,pq.district*130+p);
    }
    return out;
  }
  function near896(px,py,rad){
    return staticNear896(px,py,rad)
      .concat(boundary896(px,py),plotDetail896(px,py));
  }
  const prevDepth896=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth896?prevDepth896():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function')
      for(const p of near896(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid896=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near896(px,py,90))
        if(p.r>0&&Math.abs(px-p.x)<70&&Math.abs(py-p.y)<70&&
           dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid896(px,py);
  };
  if(typeof window!=='undefined')window.__outsideBoundaryLanes896={
    districtLanes:10,borderCrossings:4,visibleBoundary:true,
    emptyPlotSurvey:true,constructionPiles:true,
    southApproach:true,staticCached:true,spatialGrid:true,
    depthEntities:true,footprintCollision:true,softDetailOpen:true,
    pathsOpen:true,extraButton:false,newSql:false,
    detail:()=>build896(),boundary:boundary896,
    plotDetail:plotDetail896,near:near896};
})();