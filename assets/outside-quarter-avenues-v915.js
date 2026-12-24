/* v915 outside-city quarter avenues and plazas, exactly like
   Ash City, the 3 settlements and the 10 danger regions: each
   of the 50 housing quarters (10 districts x 5) is now a real
   bright place, not an empty plot grid with a sign. A wide
   continuous stone avenue cut from the actual Ash City plate
   joins the quarter entrance to its living heart, both ends
   open into stone plazas with the district identity inlay, and
   eight identity entities line the avenue as separate depth
   entities. Only drawn footprints collide; avenue centre, lane
   and every plot gate stay open. Near-quarter draw only (FPS).
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  const hearts=window.__outsideQuarterHearts913;
  const quarters=window.__outsideDistrictQuarters912;
  const districts=window.__outsideDistricts911;
  const ACCENT915=['#57c46a','#ff9ecb','#ffb35c','#c9a8ff',
    '#ffd75e','#6fd3ff','#7fe0c3','#ffe9a8','#9fe8ff','#ffd75e'];
  const SOLID915={oak:24,pine:22,stone:30,log:34,stump:28,
    bush:18,fence:26,lantern:16,bench:28,barrel:24,
    flower:0,grass:0};
  const SIZE915={oak:178,pine:174,stone:104,log:112,stump:94,
    bush:94,fence:112,lantern:104,bench:94,barrel:62,
    flower:86,grass:80};
  function heart915(d,q){
    return hearts?hearts.heart(d,q):
      {x:districtRect(d).x+(q%2?760:3336),
       y:districtRect(d).y+1140+(q-1)*1760};
  }
  function entrance915(d,q){
    return quarters?quarters.entrance(d,q):
      {x:districtRect(d).x+2030,y:heart915(d,q).y};
  }
  function avenue915(d,q){
    const h=heart915(d,q),e=entrance915(d,q);
    return{district:d,quarter:q,heart:h,entrance:e,
      x0:Math.min(h.x,e.x),x1:Math.max(h.x,e.x),y:h.y,
      width:168,heartPlaza:[392,196],entrancePlaza:[318,168],
      accent:ACCENT915[d-1]};
  }
  function props915(d,q){
    const a=avenue915(d,q),out=[];
    const types=districts&&districts.identity?
      districts.identity[d-1][7]:['oak','flower','stone','grass'];
    [0.2,0.4,0.6,0.8].forEach((f,i)=>{
      const px=a.heart.x+(a.entrance.x-a.heart.x)*f;
      for(const s of[-1,1]){
        const type=i===1?'lantern':i===3?'flower':
          types[(i+(s>0?1:0)+q)%4];
        out.push({type,x:px,y:a.y+s*132,size:SIZE915[type],
          seed:d*1701+q*181+i*13+s,r:SOLID915[type]||0,d,q});
      }
    });
    return out;
  }
  const AVENUES915=[],PROPS915=[];
  for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
    AVENUES915.push(avenue915(d,q));
    for(const p of props915(d,q))PROPS915.push(p);
  }
  /* actual Ash City stone path crop, same crop as the outside
     roads (v902), mirrored at seams and cached once. */
  const plate915=typeof loadPlate==='function'?
    loadPlate(new Image(),
      'assets/ash-city-ground-masterpiece-v792.webp','high'):null;
  let tile915=null;
  function stone915(){
    if(tile915)return tile915;
    if(!plate915||typeof plateReady!=='function'||
       !plateReady(plate915))return null;
    const c=document.createElement('canvas');
    c.width=180;c.height=270; /* v939 2x stone tile */
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(plate915,680,280,60,90,0,0,180,270);
    tile915=c;return c;
  }
  function fillStone915(x0,y0,x1,y1){
    const tile=stone915();
    if(!tile){
      x.fillStyle='#d8bd8e';x.fillRect(x0,y0,x1-x0,y1-y0);return;
    }
    /* v919 one cached mirrored pattern fill per strip/plaza,
       not hundreds of transformed drawImage calls per frame */
    if(!tile._pat915){
      const pc=document.createElement('canvas');
      pc.width=360;pc.height=540; /* v939 2x mirrored pattern */const pg=pc.getContext('2d');
      pg.drawImage(tile,0,0,180,270);pg.save();pg.translate(360,0);
      pg.scale(-1,1);pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(0,540);pg.scale(1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      pg.save();pg.translate(360,540);pg.scale(-1,-1);
      pg.drawImage(tile,0,0,180,270);pg.restore();
      tile._pat915=x.createPattern(pc,'repeat');if(tile._pat915.setTransform)tile._pat915.setTransform(new DOMMatrix().scale(.25) /* v941 finer cobble, mirror repeat unreadable */); /* v939 pattern world size unchanged */
    }
    x.save();x.fillStyle=tile._pat915;
    x.fillRect(x0,y0,x1-x0,y1-y0);x.restore();
  }
  function plaza915(cx,cy,rx,ry,accent){
    if(typeof viewBox!=='undefined'&&viewBox&&
       (cx+rx<viewBox.x0||cx-rx>viewBox.x1||
        cy+ry<viewBox.y0||cy-ry>viewBox.y1))return; /* v937 off-camera plaza never fills */
    x.save();
    x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.clip();
    fillStone915(cx-rx,cy-ry,cx+rx,cy+ry);
    x.restore();
    /* v934 no accent ellipse ring over plaza/fences/ground:
       stone plaza only, identity lives in the entities. */
  }
  function drawAvenue915(a){
    /* feathered bright avenue over the lane, under every living
       entity: it is ground, never a depth band over the hero. */
    x.save();
    const grad=x.createLinearGradient(0,a.y-a.width/2,0,
      a.y+a.width/2);
    grad.addColorStop(0,'rgba(216,189,142,0)');
    grad.addColorStop(.16,'rgba(216,189,142,.92)');
    grad.addColorStop(.84,'rgba(216,189,142,.92)');
    grad.addColorStop(1,'rgba(216,189,142,0)');
    x.fillStyle=grad;
    x.fillRect(Math.max(a.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.y-a.width/2,Math.min(a.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820))-Math.max(a.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.width); /* v934 camera-clipped, no full-width overdraw */
    x.beginPath();
    x.rect(Math.max(a.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.y-a.width/2+14,Math.min(a.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820))-Math.max(a.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.width-28);
    x.clip();
    fillStone915(Math.max(a.x0,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.y-a.width/2,
      Math.min(a.x1,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820)),a.y+a.width/2); /* v934 camera-clipped stone, walking FPS */
    x.restore();
    x.save();
    x.globalAlpha=.8;x.strokeStyle=a.accent;x.lineWidth=5;
    for(const s of[-1,1]){
      x.beginPath();
      x.moveTo(Math.max(a.x0+24,(typeof viewBox!=='undefined'&&viewBox?viewBox.x0:hero.x-820)),a.y+s*(a.width/2-13));
      x.lineTo(Math.min(a.x1-24,(typeof viewBox!=='undefined'&&viewBox?viewBox.x1:hero.x+820)),a.y+s*(a.width/2-13));
      x.stroke();
    }
    x.restore();
    plaza915(a.heart.x,a.heart.y,a.heartPlaza[0],
      a.heartPlaza[1],a.accent);
    plaza915(a.entrance.x,a.entrance.y,a.entrancePlaza[0],
      a.entrancePlaza[1],a.accent);
  }
  function nearAvenues915(){
    return AVENUES915.filter(a=>
      hero.x>a.x0-980&&hero.x<a.x1+980&&
      Math.abs(hero.y-a.y)<980);
  }
  const prevDepth915=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevDepth915?prevDepth915():[];
    if(scene!=='outside')return out;
    for(const a of nearAvenues915())
      out.push({y:-1e9+a.district*10+a.quarter,x:a.heart.x,
        gx0:Math.min(a.x0,a.heart.x-392,a.entrance.x-318),
        gx1:Math.max(a.x1,a.heart.x+392,a.entrance.x+318),
        gy0:a.y-196,gy1:a.y+196, /* v935 real drawn bounds */
        piece:true,f:()=>drawAvenue915(a)});
    if(typeof drawEnvSpriteAt==='function')
      for(const p of PROPS915)
        if(Math.abs(hero.x-p.x)<980&&Math.abs(hero.y-p.y)<980)
          out.push({y:p.y,x:p.x,piece:true,
            f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
    return out;
  };
  const prevSolid915=solidAt;
  solidAt=function(px,py){
    if(scene==='outside'){
      const d=Math.min(5,Math.max(1,
        Math.floor(px/(OUT_W/5))+1))+(py<OUT_H/2?0:5);
      const r=districtRect(d);
      const q=Math.min(5,Math.max(1,
        Math.floor((py-r.y-260)/1760)+1));
      for(let qq=Math.max(1,q-1);qq<=Math.min(5,q+1);qq++){
        const base=((d-1)*5+qq-1)*8;
        for(let i=0;i<8;i++){
          const p=PROPS915[base+i];
          if(p.r>0&&Math.abs(px-p.x)<80&&Math.abs(py-p.y)<80&&
             dist(px,py,p.x,p.y)<p.r)return true;
        }
      }
    }
    return prevSolid915(px,py);
  };
  window.__outsideQuarterAvenues915={
    districts:10,quartersPerDistrict:5,quarters:50,
    physicalAvenues:50,heartPlazas:50,entrancePlazas:50,
    avenueEntities:400,actualCityStone:true,
    categorizedLikeDangerRegions:true,identityInlay:true,
    depthEntities:true,footprintCollision:true,
    avenueCentreOpen:true,laneOpen:true,plotGatesOpen:true,
    nearOnlyDraw:true,extraButton:false,newSql:false,
    richCityV291Applied:false,avenue:avenue915,
    props:props915,avenues:AVENUES915};
})();
