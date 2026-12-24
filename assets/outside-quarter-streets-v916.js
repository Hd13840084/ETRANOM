/* v916 outside-city residential streets, exactly like Ash City,
   the 3 settlements and the 10 danger regions: the 10 housing
   districts x 5 quarters are no longer an empty plot grid.
   Every quarter has two named residential streets (100 total),
   on the border lanes of its two plot rows (never through a
   plot), joining the plot gates, quarter avenue and district
   boulevard through the lane crossings. Each street
   is bright continuous stone cut from the actual Ash City plate,
   with an identity junction plaza and street sign where it meets
   the boulevard, plus five separate depth entities at its lane
   crossings. The existing interact button opens the street panel
   (no extra HUD/menu button): district category, quarter, plots
   served, occupancy, nearest empty plot, own plot, directions
   and the five-stage house flow. Only drawn footprints collide;
   street centre, crossings, lane and every plot gate stay open.
   Near-street draw only (FPS). No new state/SQL; rich-city v291
   NOT applied; Eron resources untouched. */
(function(){
  const quarters=window.__outsideDistrictQuarters912;
  const hearts=window.__outsideQuarterHearts913;
  const districts=window.__outsideDistricts911;
  const ACCENT916=['#57c46a','#ff9ecb','#ffb35c','#c9a8ff',
    '#ffd75e','#6fd3ff','#7fe0c3','#ffe9a8','#9fe8ff','#ffd75e'];
  const SOLID916={oak:24,pine:22,stone:30,log:34,stump:28,
    bush:18,fence:26,lantern:16,bench:28,barrel:24,
    flower:0,grass:0};
  const SIZE916={oak:172,pine:168,stone:104,log:110,stump:92,
    bush:82,fence:110,lantern:102,bench:84,barrel:62, /* v918 bench/bush clear of street edge */
    flower:86,grass:80};
  const CROSS916=[510,1270,2030,2790,3550];
  function heart916(d,q){
    return hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
  }
  function quarterName916(d,q){
    return quarters?quarters.names[d-1][q-1]:'محله '+fa(q);
  }
  function street916(d,q,side){
    const r=districtRect(d),h=heart916(d,q);
    const north=side<0,lo=(q-1)*20+(north?1:11);
    return{district:d,quarter:q,side,north,
      name:'خیابان '+(north?'شمالی':'جنوبی')+' '+
        quarterName916(d,q),
      x0:r.x+130,x1:r.x+3930,y:h.y+side*880,width:116,
      sign:{x:r.x+2030,y:h.y+side*880},
      plotLo:lo,plotHi:lo+9,accent:ACCENT916[d-1]};
  }
  function props916(d,q,side){
    const s=street916(d,q,side),r=districtRect(d),out=[];
    const types=districts&&districts.identity?
      districts.identity[d-1][7]:['oak','flower','stone','grass'];
    CROSS916.forEach((off,i)=>{
      const type=i===2?'stone':i===1||i===3?'lantern':
        types[(i+q+(side>0?1:0))%4];
      out.push({type,x:r.x+off,
        y:s.y+(i%2?108:-108),size:SIZE916[type], /* v918 props on verge, never street edge/grass strip */
        seed:d*1901+q*211+(side>0?37:0)+i*17,
        r:SOLID916[type]||0,d,q,side});
    });
    return out;
  }
  const STREETS916=[],PROPS916=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
    for(const side of[-1,1]){
      STREETS916.push(street916(d,q,side));
      for(const p of props916(d,q,side))PROPS916.push(p);
    }
  /* actual Ash City stone path crop, same crop as the city paths
     and v915 avenues, mirrored at seams and cached once. */
  const plate916=typeof loadPlate==='function'?
    loadPlate(new Image(),
      'assets/ash-city-ground-masterpiece-v792.webp','high'):null;
  let tile916=null;
  function stone916(){
    if(tile916)return tile916;
    if(!plate916||typeof plateReady!=='function'||
       !plateReady(plate916))return null;
    const c=document.createElement('canvas');
    c.width=180;c.height=270; /* v939 2x stone tile */
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(plate916,680,280,60,90,0,0,180,270);
    tile916=c;return c;
  }
  function fillStone916(x0,y0,x1,y1){
    const tile=stone916();
    if(!tile){
      x.fillStyle='#d8bd8e';x.fillRect(x0,y0,x1-x0,y1-y0);return;
    }
    /* v919 one cached mirrored pattern fill per strip/plaza,
       not hundreds of transformed drawImage calls per frame */
    if(!tile._pat916){
      const pc=document.createElement('canvas');
      pc.width=360;pc.height=540; /* v939 2x mirrored pattern */const pg=pc.getContext('2d');
      pg.drawImage(tile,0,0,180,270);pg.save();pg.translate(360,0);
      pg.scale(-1,1);pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(0,540);pg.scale(1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(360,540);pg.scale(-1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      tile._pat916=x.createPattern(pc,'repeat');if(tile._pat916.setTransform)tile._pat916.setTransform(new DOMMatrix().scale(.25) /* v941 finer cobble, mirror repeat unreadable */); /* v939 pattern world size unchanged */
    }
    x.save();x.fillStyle=tile._pat916;
    x.fillRect(x0,y0,x1-x0,y1-y0);x.restore();
  }
  function drawStreet916(s){
    /* feathered bright residential street over the existing lane,
       under every living entity: ground, never a depth band. */
    x.save();
    const grad=x.createLinearGradient(0,s.y-s.width/2,0,
      s.y+s.width/2);
    grad.addColorStop(0,'rgba(216,189,142,0)');
    grad.addColorStop(.18,'rgba(216,189,142,.94)');
    grad.addColorStop(.82,'rgba(216,189,142,.94)');
    grad.addColorStop(1,'rgba(216,189,142,0)');
    x.fillStyle=grad;
    x.fillRect(Math.max(s.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.y-s.width/2,Math.min(s.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820))-Math.max(s.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.width); /* v934 camera-clipped, no full-width overdraw */
    x.beginPath();
    x.rect(Math.max(s.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.y-s.width/2+12,Math.min(s.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820))-Math.max(s.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.width-24);
    x.clip();
    fillStone916(Math.max(s.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.y-s.width/2,
      Math.min(s.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820)),s.y+s.width/2); /* v934 camera-clipped stone, walking FPS */
    x.restore();
    /* identity junction plaza where the street meets the
       district boulevard, with the street sign post on it. */
    if(typeof viewBox==='undefined'||!viewBox||
       (s.sign.x+196>=viewBox.x0&&s.sign.x-196<=viewBox.x1&&
        s.sign.y+82>=viewBox.y0&&s.sign.y-82<=viewBox.y1)){ /* v937 off-camera junction never fills */
    x.save();
    x.beginPath();
    x.ellipse(s.sign.x,s.sign.y,196,82,0,0,7);x.clip(); /* v918 junction plaza meets street, no grass strip */
    fillStone916(s.sign.x-196,s.sign.y-82,
      s.sign.x+196,s.sign.y+82);
    x.restore();}
    x.save();
    x.globalAlpha=.85;x.strokeStyle=s.accent;x.lineWidth=5;
    for(const e of[-1,1]){
      x.beginPath();
      x.moveTo(Math.max(s.x0+20,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),s.y+e*(s.width/2-11));
      x.lineTo(Math.min(s.x1-20,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820)),s.y+e*(s.width/2-11));
      x.stroke();
    }
    /* v934 no junction ellipse rings over fences/ground:
       stone junction only, sign post carries identity. */
    x.restore();
  }
  function compass916(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel916(d,q,side){
    const s=street916(d,q,side),h=heart916(d,q);
    const occupied=outsidePlots.filter(v=>v.district===d&&
      v.plot>=s.plotLo&&v.plot<=s.plotHi);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(let p=s.plotLo;p<=s.plotHi;p++){
      if(occupied.some(v=>v.plot===p))continue;
      const pos=plotPos(d,p),dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const m=myPlot(),id=window.__outsideDistricts911;
    const e=quarters?quarters.entrance(d,q):h;
    let t='<h2>🛣️ '+s.name+
      '<br>منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]+
      ' — محله '+fa(q)+' از ۵</h2>'+
      '<div class="sub">دسته‌بندی مثل مناطق خطر: هر منطقه '+
      '۵ محله دارد و هر محله خیابان و میدان خودش را؛ این '+
      'خیابان قطعه‌های '+fa(s.plotLo)+' تا '+fa(s.plotHi)+
      ' را به خیابان محله و بلوار منطقه وصل می‌کند.</div>';
    t+=IT+'هویت محله: <b>'+quarterName916(d,q)+'</b>'+
      (id&&id.identity?'<br>دسته منطقه: <b>'+
      id.identity[d-1][1]+'</b> — ورودی منطقه: <b>'+
      id.identity[d-1][2]+'</b> — نشانه: <b>'+
      id.identity[d-1][3]+'</b>':'')+
      '<br>خیابان‌های این محله: خیابان شمالی و خیابان جنوبی '+
      quarterName916(d,q)+'</div>';
    t+=IT+'قطعه گرفته‌شده این خیابان: <b>'+
      fa(occupied.length)+' از ۱۰</b> — خانه ساخته‌شده: <b>'+
      fa(houses)+'</b> — خالی: <b>'+fa(10-occupied.length)+
      '</b>'+(nearest?'<br>نزدیک‌ترین قطعه خالی این خیابان: '+
      '<b>قطعه '+fa(nearest)+'</b> ('+
      compass916(plotPos(d,nearest).x,plotPos(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>';
    t+=IT+'قلب همین محله: '+compass916(h.x,h.y)+
      '<br>ورودی همین محله: '+compass916(e.x,e.y)+
      '<br>میدان مرکزی و بازارچه: '+compass916(OUT_W/2,OUT_H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass916(OUT_W/2+820,OUT_H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass916(OUT_W/2,OUT_H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.</div>';
    openPanel(t+closeBtn);
  }
  const prevDepth916=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth916?prevDepth916():[];
    if(scene!=='outside')return out;
    for(const s of STREETS916)
      if(hero.x>s.x0-980&&hero.x<s.x1+980&&
         Math.abs(hero.y-s.y)<980){
        out.push({y:-1e9+100+s.district*10+s.quarter+
          (s.north?0:1),x:s.sign.x,
          gx0:s.x0,gx1:s.x1,gy0:s.y-82,gy1:s.y+82,
          piece:true,f:()=>drawStreet916(s)}); /* v935 bounds */
        out.push({y:s.sign.y+56,x:s.sign.x,piece:true,f:()=>{
          if(dist(hero.x,hero.y,s.sign.x,s.sign.y)<640)
            label(s.sign.x,s.sign.y-154,'🛣️ '+s.name+
              ' — قطعه '+fa(s.plotLo)+' تا '+fa(s.plotHi),
              '#ffe9a8',31,true) /* v918 street sign readable */;
        }});
      }
    if(typeof drawEnvSpriteAt==='function')
      for(const p of PROPS916)
        if(Math.abs(hero.x-p.x)<980&&Math.abs(hero.y-p.y)<980)
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid916=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++)
        for(let si=0;si<2;si++){
          const base=(((d-1)*5+qq-1)*2+si)*5;
          for(let i=0;i<5;i++){
            const p=PROPS916[base+i];
            if(p.r>0&&Math.abs(px-p.x)<80&&
               Math.abs(py-p.y)<80&&
               dist(px,py,p.x,p.y)<p.r)return true;
          }
        }
    }
    return prevSolid916(px,py);
  };
  const prevNear916=findNear,prevInteract916=interact;
  findNear=function(){
    const prev=prevNear916();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&prev.type!=='plot')return prev;
    let best=null,bd=1e18;
    for(const s of STREETS916){
      const dd=dist(hero.x,hero.y,s.sign.x,s.sign.y);
      if(dd<bd){bd=dd;best=s}
    }
    if(!best||bd>=170)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<=bd)return prev;
    return{type:'outsideQuarterStreet916',
      district:best.district,quarter:best.quarter,
      side:best.side,x:best.sign.x,y:best.sign.y,
      label:'✋ '+best.name};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideQuarterStreet916'){
      hero.actionT=.45;
      panel916(near.district,near.quarter,near.side);return;
    }
    return prevInteract916();
  };
  window.__outsideQuarterStreets916={
    districts:10,quartersPerDistrict:5,quarters:50,
    streetsPerQuarter:2,residentialStreets:100,
    junctionPlazas:100,streetSigns:100,streetEntities:500,
    actualCityStone:true,categorizedLikeDangerRegions:true,
    identityInlay:true,depthEntities:true,
    footprintCollision:true,streetCentreOpen:true,
    crossingsOpen:true,laneOpen:true,plotGatesOpen:true,
    streetPanel:true,nearOnlyDraw:true,extraButton:false,
    newSql:false,richCityV291Applied:false,
    street:street916,props:props916,streets:STREETS916,
    panel:panel916};
})();
