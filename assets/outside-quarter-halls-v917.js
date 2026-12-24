/* v959 fallback if core helpers are absent (tests/partial load) */
if(typeof canonicalPlots959!=='function'){
  var canonicalPlots959=function(d){var out=[];
    for(var q=0;q<5;q++){var c1=(d*3+q*7)%10;
      out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
  var activePlots959=function(d){return canonicalPlots959(d)};
  var emptyPlots959=function(d){return canonicalPlots959(d)
    .filter(function(p){return !(typeof outsidePlots!=='undefined'&&
      outsidePlots.some(function(v){
        return v.district===d&&v.plot===p}))})};
  var quarterPlots959=function(d,q){return canonicalPlots959(d)
    .filter(function(p){return p>(q-1)*20&&p<=q*20})};
  var emptyQuarterPlots959=function(d,q){
    return emptyPlots959(d).filter(function(p){
      return p>(q-1)*20&&p<=q*20})};
}
/* v958: the district-1 quarter-1 hall base sat in the lake,
   so v951 draw-dropped the whole hall while its front-band
   collision and entrance stayed -- an invisible settlement
   building. Water-edge halls now step to the dry shore on
   the same avenue; ring, forecourt and collision follow.
   v957: hall piece table held the Rootwood carpenter twice,
   so some districts repeated the same visual hall; slot 19
   is now the measured Grainfield granary piece.
   v917 outside-city quarter service halls, exactly like Ash
   City and the 3 settlements: every one of the 50 housing
   quarters (10 districts x 5, as 10 danger regions x 5 areas)
   now has its own physical public building on its avenue,
   between its living heart and quarter entrance. The body is
   an ACTUAL Ash City / Grainfield / Rootwood / Ironhollow
   masterpiece building piece (same measured boxes/entrances
   as the v904 houses), one separate depth entity at its real
   base with contact shadow, hero readable behind it, measured
   entrance ring on a bright stone forecourt path from the
   avenue, and yard lantern/flower/bench/barrel as separate
   depth entities. Only the drawn body front band and drawn
   prop footprints collide; entrance corridor, forecourt,
   avenue centre, lane, behind-hall path and every plot gate
   stay open -- no invisible wall, no flat photo. The EXISTING
   interact button at the entrance ring opens the hall panel
   (no extra HUD/menu button): quarter/district identity,
   hall service, keeper, all five halls of the district,
   occupancy/houses/empty, nearest empty plot, own plot,
   directions and the five-stage house flow. Near-hall draw
   only (FPS). No new state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  const quarters=window.__outsideDistrictQuarters912;
  const hearts=window.__outsideQuarterHearts913;
  const keepers=window.__outsideQuarterKeepers914;
  const ACCENT917=['#57c46a','#ff9ecb','#ffb35c','#c9a8ff',
    '#ffd75e','#6fd3ff','#7fe0c3','#ffe9a8','#9fe8ff','#ffd75e'];
  /* measured real building pieces, same table as v904 houses:
     [plate, box, entrance fraction, drawn width] */
  const PIECES917=[
    ['root',[145,195,545,565],.80,292],
    ['grain',[395,775,655,995],.65,272],
    ['grain',[1025,465,1375,745],.31,300],
    ['root',[825,795,1185,1085],.53,292],
    ['root',[635,85,985,365],.36,300],
    ['grain',[245,25,595,505],.60,430],
    ['iron',[225,105,595,505],.62,430],
    ['root',[185,605,545,945],.75,300],
    ['grain',[945,915,1335,1185],.24,306],
    ['iron',[165,795,525,1105],.54,300],
    ['city',[315,175,575,390],.50,306],
    ['city',[880,170,1135,390],.47,300],
    ['root',[975,205,1325,505],.39,300],
    ['iron',[755,85,1025,305],.48,390],
    ['city',[835,675,1040,900],.50,360],
    ['iron',[1005,235,1375,565],.61,306],
    ['city',[205,870,435,1045],.48,360],
    ['grain',[875,145,1245,475],.57,314],
    ['iron',[785,675,1325,1165],.16,460],
    ['grain',[105,445,385,765],.54,286]]; /* v957 granary */
  function heart917(d,q){
    return hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
  }
  function quarterName917(d,q){
    return quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
  }
  function service917(d,q){
    return hearts&&hearts.content?hearts.content[d-1][q-1]:
      quarterName917(d,q);
  }
  function hall917(d,q){
    const h=heart917(d,q),r=districtRect(d);
    const dir=h.x<r.x+2030?1:-1;
    const spec=PIECES917[(d*7+q*3)%20];
    const box=spec[1],aspect=(box[3]-box[1])/(box[2]-box[0]);
    /* v983 exact scale of the piece's own city/settlement
       plate; fixed hall width blurred small pieces and
       shrank large settlement halls into simple sheds */
    const sc983=spec[0]==='city'?[2048/1388,2000/1361]:
      [2048/1440,2027/1424];
    const w=(box[2]-box[0])*sc983[0],hh=w*aspect; /* v988 exact native city/settlement scale, no clamp */
    let cx=h.x+dir*635; cx=cx<r.x+2048?Math.min(cx,r.x+1840-w/2):Math.max(cx,r.x+2256+w/2); /* v988 native hall keeps avenue open */
    let baseY=h.y+205;
    if(typeof outInWater==='function'&&outInWater(cx,baseY))
      for(const dy958 of[80,-80,140,-140,200,-200])
        if(!outInWater(cx,baseY+dy958)){baseY+=dy958;break}
    const ringX=cx+(spec[2]-.5)*w;
    return{district:d,quarter:q,heart:h,dir,spec,
      name:'تالار '+quarterName917(d,q),
      service:service917(d,q),x:cx,baseY,w,h:hh,
      ring:{x:ringX,y:baseY+47},accent:ACCENT917[d-1]};
  }
  function props917(d,q){
    const a=hall917(d,q),out=[];
    const defs=[['lantern',-1,92,16],['flower',1,78,0],
      ['bench',-1,86,28],['barrel',1,56,24]]; /* v945 hall yard sparse, city scale */
    defs.forEach((p,i)=>{
      out.push({type:p[0],x:a.x+p[1]*(a.w/2+72),
        y:a.baseY+(i<2?62:112),size:p[2],
        seed:d*2101+q*223+i*19,r:p[3],d,q});
    });
    return out;
  }
  const HALLS917=[],PROPS917=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
    HALLS917.push(hall917(d,q));
    for(const p of props917(d,q))PROPS917.push(p);
  }
  function plate917(key){
    if(key==='city')return typeof outGatePlate859!=='undefined'?
      outGatePlate859:null;
    if(key==='grain')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.grain:null;
    if(key==='iron')return typeof outLandmarkPlates865!=='undefined'?
      outLandmarkPlates865.iron:null;
    return typeof outRealPlates866!=='undefined'?
      outRealPlates866.root:null;
  }
  /* bright forecourt: actual Ash City stone, same crop as the
     v915 avenues / v916 streets, ground under living entities */
  const plateStone917=typeof loadPlate==='function'?
    loadPlate(new Image(),
      'assets/ash-city-ground-masterpiece-v792.webp','high'):null;
  let tile917=null;
  function stone917(){
    if(tile917)return tile917;
    if(!plateStone917||typeof plateReady!=='function'||
       !plateReady(plateStone917))return null;
    const c=document.createElement('canvas');
    c.width=180;c.height=270; /* v939 2x stone tile */
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(plateStone917,665,300,60,90,0,0,180,270);
    tile917=c;return c;
  }
  function fillStone917(x0,y0,x1,y1){
    const tile=stone917();
    if(!tile){
      x.fillStyle='#d8bd8e';x.fillRect(x0,y0,x1-x0,y1-y0);return;
    }
    /* v919 one cached mirrored pattern fill per strip/plaza,
       not hundreds of transformed drawImage calls per frame */
    if(!tile._pat917){
      const pc=document.createElement('canvas');
      pc.width=360;pc.height=540; /* v939 2x mirrored pattern */const pg=pc.getContext('2d');
      pg.drawImage(tile,0,0,180,270);pg.save();pg.translate(360,0);
      pg.scale(-1,1);pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(0,540);pg.scale(1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(360,540);pg.scale(-1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      tile._pat917=x.createPattern(pc,'repeat');if(tile._pat917.setTransform)tile._pat917.setTransform(new DOMMatrix().scale(.25) /* v941 finer cobble, mirror repeat unreadable */); /* v939 pattern world size unchanged */
    }
    x.save();x.fillStyle=tile._pat917;
    x.fillRect(x0,y0,x1-x0,y1-y0);x.restore();
  }
  function drawForecourt917(a){
    /* stone forecourt from avenue centre to the entrance ring,
       feathered into the lane, never a depth band over hero */
    const x0=a.ring.x-66,x1=a.ring.x+66;
    const y0=a.heart.y-12,y1=a.ring.y+26;
    x.save();
    x.beginPath(); /* v951 narrow city entrance path, giant cream forecourt ellipse deleted */
    if(x.roundRect)x.roundRect(x0,y0,x1-x0,y1-y0,34);
    else x.rect(x0,y0,x1-x0,y1-y0);
    x.clip();
    fillStone917(x0,y0,x1,y1);
    x.restore();
    /* v933 no huge accent ellipse outline over fences/ground:
       stone forecourt only, entrance gold ring stays small. */
  }
  function drawHall917(a){
    const img=plate917(a.spec[0]);
    if(img&&typeof plateReady==='function'&&plateReady(img)){
      x.save();
      x.fillStyle='rgba(20,26,12,.30)';
      x.beginPath();
      x.ellipse(a.x+14,a.baseY+8,a.w*.46,19,0,0,7);x.fill();
      x.restore();
      if(typeof drawRealPiece866==='function')
        drawRealPiece866(img,a.spec[1],a.x,a.baseY,a.w);
    }else if(typeof drawEnvSpriteAt==='function'){
      /* plate still loading: living yard detail only, never a
         grey slab or flat photo standing for the building */
      drawEnvSpriteAt('stone',a.x-70,a.baseY,92,a.district*31);
      drawEnvSpriteAt('lantern',a.x+70,a.baseY,104,a.quarter*37);
    }
    /* gold entrance ring on the measured entrance, city method */
    x.save();
    x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
    x.beginPath();x.ellipse(a.ring.x,a.ring.y,54,16,0,0,7);
    x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3.4;
    x.beginPath();x.ellipse(a.ring.x,a.ring.y,54,16,0,0,7);
    x.stroke();
    x.restore();
    if(dist(hero.x,hero.y,a.x,a.baseY)<640)
      label(a.x,a.baseY-a.h-16,'🏛️ '+a.name,
        '#ffe9a8',24,true); /* v919 short sign, service inside hall */
  }
  function compass917(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel917(d,q){
    const a=hall917(d,q),r=districtRect(d);
    const lo=(q-1)*20+1,hi=q*20;
    const occupied=outsidePlots.filter(v=>v.district===d&&
      v.plot>=lo&&v.plot<=hi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyQuarterPlots959(d,q)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const m=myPlot(),id=window.__outsideDistricts911;
    const e=quarters?quarters.entrance(d,q):a.heart;
    const keeper=keepers&&keepers.people?
      keepers.people[d-1][q-1]:null;
    let t='<h2>🏛️ '+a.name+
      '<br>منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]+
      ' — محله '+fa(q)+' از ۵</h2>'+
      '<div class="sub">هر محله مثل شهر و سه آبادی ساختمان '+
      'عمومی خودش را روی خیابان محله دارد؛ خدمت این تالار: '+
      '<b>'+a.service+'</b>'+
      (keeper?' — نگهبان قلب محله: <b>'+keeper[0]+'، '+
        keeper[1]+'</b>':'')+'.</div>';
    t+=IT+'هویت محله: <b>'+quarterName917(d,q)+'</b>'+
      (id&&id.identity?'<br>دسته منطقه: <b>'+
      id.identity[d-1][1]+'</b> — ورودی منطقه: <b>'+
      id.identity[d-1][2]+'</b> — نشانه: <b>'+
      id.identity[d-1][3]+'</b>':'')+
      '<br>تالارهای پنج محله این منطقه: '+
      [1,2,3,4,5].map(i=>'تالار '+quarterName917(d,i)+
        ' ('+service917(d,i)+')').join(' — ')+'</div>';
    t+=IT+'زمین‌های فعال این محله: <b>'+quarterPlots959(d,q).map(p=>fa(p)).join(' و ')+
      '</b> — گرفته‌شده: <b>'+fa(occupied.length)+' از '+fa(quarterPlots959(d,q).length)+'</b>'+
      ' — خانه ساخته‌شده: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyQuarterPlots959(d,q).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        fa(nearest)+'</b> ('+
        compass917(plotPos(d,nearest).x,plotPos(d,nearest).y)+
        ')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>';
    t+=IT+'قلب همین محله: '+compass917(a.heart.x,a.heart.y)+
      '<br>ورودی همین محله: '+compass917(e.x,e.y)+
      '<br>میدان مرکزی و بازارچه: '+compass917(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass917(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass917(OUT_W/2,OUT_H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.</div>';
    openPanel(t+closeBtn);
  }
  const prevDepth917=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth917?prevDepth917():[];
    if(scene!=='outside')return out;
    for(const a of HALLS917)
      if(Math.abs(hero.x-a.x)<980&&
         Math.abs(hero.y-a.baseY)<980){
        out.push({y:-1e9+200+a.district*10+a.quarter,x:a.x,
          gx0:a.ring.x-66,gx1:a.ring.x+66, /* v951 path bounds */
          gy0:a.heart.y-30,gy1:a.ring.y+34,
          piece:true,f:()=>drawForecourt917(a)}); /* v935 */
        out.push({y:a.baseY,x:a.x,piece:true,
          f:()=>drawHall917(a)});
      }
    if(typeof drawEnvSpriteAt==='function')
      for(const p of PROPS917)
        if(Math.abs(hero.x-p.x)<980&&Math.abs(hero.y-p.y)<980)
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid917=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++){
        const a=HALLS917[(d-1)*5+qq-1];
        /* drawn body front band only; entrance corridor and
           forecourt open, behind-hall avenue path open */
        if(Math.abs(px-a.x)<a.w*.42&&py>a.baseY-58&&
           py<a.baseY+8&&
           !(Math.abs(px-a.ring.x)<42&&py>a.baseY-20))
          return true;
        const base=((d-1)*5+qq-1)*4;
        for(let i=0;i<4;i++){
          const p=PROPS917[base+i];
          if(p.r>0&&Math.abs(px-p.x)<80&&
             Math.abs(py-p.y)<80&&
             dist(px,py,p.x,p.y)<p.r)return true;
        }
      }
    }
    return prevSolid917(px,py);
  };
  const prevNear917=findNear,prevInteract917=interact;
  findNear=function(){
    const prev=prevNear917();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&!['plot','outsideQuarter912',
        'outsideQuarterHeart913','outsideEntrance911',
        'outsideQuarterStreet916'].includes(prev.type))
      return prev;
    let best=null,bd=1e18;
    for(const a of HALLS917){
      const dd=dist(hero.x,hero.y,a.ring.x,a.ring.y);
      if(dd<bd){bd=dd;best=a}
    }
    if(!best||bd>=180)return prev;
    if(prev&&dist(hero.x,hero.y,prev.x,prev.y)<=bd)return prev;
    return{type:'outsideQuarterHall917',
      district:best.district,quarter:best.quarter,
      x:best.ring.x,y:best.ring.y,
      label:'✋ '+best.name};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideQuarterHall917'){
      hero.actionT=.45;
      panel917(near.district,near.quarter);return;
    }
    return prevInteract917();
  };
  window.__outsideQuarterHalls917={
    districts:10,quartersPerDistrict:5,quarters:50,
    serviceHalls:50,hallEntities:200,actualBuildingPieces:true,
    categorizedLikeDangerRegions:true,depthEntities:true,
    footprintCollision:true,entranceCorridorOpen:true,
    forecourtOpen:true,avenueCentreOpen:true,laneOpen:true,
    plotGatesOpen:true,behindHallOpen:true,hallPanel:true,
    nearOnlyDraw:true,hallDryShore958:true,
    extraButton:false,newSql:false,
    richCityV291Applied:false,hall:hall917,props:props917,
    halls:HALLS917,panel:panel917};
})();
