/* v1576 Ash City interiors redesign (Eron order 2026-12-28: whole game
   redesigned from the start, every building changed to match its
   identity; interior objects/services INSIDE the building).
   Each of the 11 interiors is built entity by entity at runtime:
   calm readable floor, back wall with windows/banners, identity
   furniture standing exactly on the measured GEO11 collision
   footprints (city-interiors-v848), carpet to the real south door,
   plus a living overlay (forge/altar fire, cauldron bubbles,
   crystal glow, lamp light, dust) drawn as separate animated
   entities. No interior photo download at all, so the city loading
   hang fixed in v1574 cannot return through interiors; plates are
   cached LRU 3. Keeper/guest/hero/collision/depth/minimap/exit keep
   the proven v848 pipeline. No new SQL, no extra button. */
(function(){
  const W=1408,H=1760;
  const SPEC={
    guild:{floor:['#4a4038','#54483c'],wall:'#3a3f5c',trim:'#d4af37',carpet:'#27408f',kind:'quest',items:['scroll','map','trophy','book']},
    pvp:{floor:['#5c4a3a','#66523f'],wall:'#4c2c34',trim:'#ff7a9a',carpet:'#8e2438',kind:'arena',items:['sword','shield','dummy','banner']},
    stable:{floor:['#6b5836','#75603a'],wall:'#4c3a26',trim:'#c9a86a',carpet:'#7a5c2e',kind:'stall',items:['hay','saddle','bucket','horse']},
    smith:{floor:['#3f3f46','#48484f'],wall:'#33363f',trim:'#ff9a4a',carpet:'#5c3220',kind:'forge',items:['anvil','sword','barrel','coal']},
    inn:{floor:['#5e4630','#684e34'],wall:'#4a3a52',trim:'#ffd75e',carpet:'#6e2f3a',kind:'inn',items:['mug','plate','bed','lamp']},
    alch:{floor:['#3d4a3a','#44523f'],wall:'#27473c',trim:'#6affc9',carpet:'#1f5c46',kind:'alch',items:['potion','herb','flask','book']},
    clinic:{floor:['#7d8a84','#87948c'],wall:'#3d5a66',trim:'#7affa8',carpet:'#2c6e5c',kind:'clinic',items:['bed','herb','potion','cross']},
    ench:{floor:['#453a5c','#4d4166'],wall:'#382a52',trim:'#c99aff',carpet:'#4c2a7a',kind:'ench',items:['crystal','book','rune','flask']},
    temple:{floor:['#5c4a3c','#66523f'],wall:'#5c3226',trim:'#ffb04a',carpet:'#8e3a1e',kind:'altar',items:['flame','candle','banner','bowl']},
    guard:{floor:['#454a54','#4e545e'],wall:'#39404e',trim:'#9ac9ff',carpet:'#2c4470',kind:'guard',items:['shield','spear','map','armor']},
    market:{floor:['#5e4c34','#68563a'],wall:'#54402a',trim:'#ffe27a',carpet:'#8e2438',kind:'stalls',items:['crate','fruit','cloth','coin']}
  };
  const cache=new Map();
  function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  function box(g,x,y,w,h,top,front,trim){
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+w/2,y+h+8,w*.52,16,0,0,7);g.fill();
    g.fillStyle=front;rr(g,x,y+26,w,h-26,10);g.fill();
    g.fillStyle=top;rr(g,x-6,y,w+12,44,12);g.fill();
    g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=3;rr(g,x-6,y,w+12,44,12);g.stroke();
    g.strokeStyle=trim;g.lineWidth=3;g.beginPath();g.moveTo(x-6,y+44);g.lineTo(x+w+6,y+44);g.stroke();
    g.fillStyle='rgba(255,255,255,.08)';
    for(let i=1;i<4;i++)g.fillRect(x+w*i/4-2,y+56,4,Math.max(0,h-80));
  }
  function item(g,kind,x,y,s,c){
    g.save();g.translate(x,y);g.scale(s,s);
    if(kind==='potion'||kind==='flask'){g.fillStyle=c;g.beginPath();g.arc(0,0,13,0,7);g.fill();g.fillRect(-4,-24,8,14);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-4,-4,4,0,7);g.fill()}
    else if(kind==='book'){g.fillStyle=c;rr(g,-14,-18,28,36,3);g.fill();g.fillStyle='#efe3c2';g.fillRect(-10,-14,20,28);g.fillStyle='rgba(0,0,0,.4)';for(let i=0;i<4;i++)g.fillRect(-7,-9+i*7,14,2)}
    else if(kind==='sword'){g.strokeStyle='#dfe6ee';g.lineWidth=5;g.beginPath();g.moveTo(-14,16);g.lineTo(14,-18);g.stroke();g.strokeStyle='#8a5a2a';g.lineWidth=6;g.beginPath();g.moveTo(-18,20);g.lineTo(-10,12);g.stroke()}
    else if(kind==='shield'){g.fillStyle=c;g.beginPath();g.moveTo(0,-20);g.lineTo(16,-13);g.lineTo(14,8);g.lineTo(0,20);g.lineTo(-14,8);g.lineTo(-16,-13);g.closePath();g.fill();g.strokeStyle='#e8dcc0';g.lineWidth=3;g.stroke()}
    else if(kind==='crystal'){g.fillStyle=c;g.beginPath();g.moveTo(0,-26);g.lineTo(13,2);g.lineTo(5,22);g.lineTo(-7,22);g.lineTo(-14,-2);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(0,-26);g.lineTo(6,0);g.lineTo(-3,10);g.closePath();g.fill()}
    else if(kind==='hay'){g.strokeStyle='#d9b45c';g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-18+i*6,12);g.lineTo(-10+i*5,-12-((i*7)%9));g.stroke()}}
    else if(kind==='crate'){g.fillStyle='#8a6238';rr(g,-18,-16,36,32,3);g.fill();g.strokeStyle='#5c3f20';g.lineWidth=3;g.strokeRect(-18,-16,36,32);g.beginPath();g.moveTo(-18,-16);g.lineTo(18,16);g.moveTo(18,-16);g.lineTo(-18,16);g.stroke()}
    else if(kind==='fruit'){for(const[dx,dy,col]of[[-10,4,'#e0524a'],[2,-4,'#f2a03d'],[12,6,'#7ac74f'],[0,10,'#c94f7c']]){g.fillStyle=col;g.beginPath();g.arc(dx,dy,9,0,7);g.fill()}}
    else if(kind==='bed'){g.fillStyle='#e8e0cc';rr(g,-30,-12,60,24,6);g.fill();g.fillStyle=c;rr(g,-30,-2,60,14,6);g.fill();g.fillStyle='#fff';rr(g,-28,-11,18,12,4);g.fill()}
    else if(kind==='scroll'||kind==='map'){g.fillStyle='#efe3c2';rr(g,-20,-14,40,28,3);g.fill();g.strokeStyle='rgba(90,60,30,.7)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-14,-6+i*7);g.lineTo(14,-6+i*7);g.stroke()}}
    else if(kind==='trophy'||kind==='coin'){g.fillStyle='#f2c14e';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.strokeStyle='#a87a1e';g.lineWidth=3;g.stroke()}
    else if(kind==='herb'){g.strokeStyle='#4f9e57';g.lineWidth=4;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(0,16);g.quadraticCurveTo(i*8,0,i*11,-16);g.stroke()}}
    else if(kind==='candle'||kind==='lamp'){g.fillStyle='#efe3c2';g.fillRect(-5,-4,10,20);g.fillStyle='#ffb04a';g.beginPath();g.ellipse(0,-13,5,9,0,0,7);g.fill()}
    else if(kind==='flame'){g.fillStyle='#ff8a3d';g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(14,-4,9,12);g.quadraticCurveTo(0,22,-9,12);g.quadraticCurveTo(-14,-4,0,-26);g.fill();g.fillStyle='#ffd75e';g.beginPath();g.ellipse(0,6,6,11,0,0,7);g.fill()}
    else if(kind==='cross'){g.fillStyle='#7affa8';g.fillRect(-5,-18,10,36);g.fillRect(-16,-6,32,10)}
    else if(kind==='spear'){g.strokeStyle='#8a5a2a';g.lineWidth=5;g.beginPath();g.moveTo(0,20);g.lineTo(0,-12);g.stroke();g.fillStyle='#dfe6ee';g.beginPath();g.moveTo(0,-26);g.lineTo(6,-10);g.lineTo(-6,-10);g.closePath();g.fill()}
    else if(kind==='anvil'){g.fillStyle='#2e3238';g.beginPath();g.moveTo(-22,-8);g.lineTo(14,-8);g.lineTo(24,-2);g.lineTo(8,2);g.lineTo(6,10);g.lineTo(14,16);g.lineTo(-14,16);g.lineTo(-6,10);g.lineTo(-8,0);g.closePath();g.fill()}
    else if(kind==='horse'){g.fillStyle='#7a5230';g.beginPath();g.ellipse(0,2,15,20,.5,0,7);g.fill();g.fillStyle='#5c3a20';g.beginPath();g.ellipse(-8,-14,7,14,.6,0,7);g.fill();g.fillStyle='#2a1c10';g.beginPath();g.arc(6,-6,3,0,7);g.fill()}
    else if(kind==='barrel'||kind==='bucket'){g.fillStyle='#8a6238';g.beginPath();g.ellipse(0,0,15,19,0,0,7);g.fill();g.strokeStyle='#5c3f20';g.lineWidth=3;g.beginPath();g.moveTo(-15,-7);g.lineTo(15,-7);g.moveTo(-15,8);g.lineTo(15,8);g.stroke()}
    else if(kind==='mug'||kind==='plate'||kind==='bowl'){g.fillStyle='#d8dce2';g.beginPath();g.ellipse(0,2,16,9,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,0,11,6,0,0,7);g.fill()}
    else if(kind==='cloth'||kind==='banner'){g.fillStyle=c;g.beginPath();g.moveTo(-14,-20);g.lineTo(14,-20);g.lineTo(14,14);g.lineTo(0,6);g.lineTo(-14,14);g.closePath();g.fill()}
    else if(kind==='saddle'){g.fillStyle='#8a4a2a';g.beginPath();g.ellipse(0,2,20,11,0,0,7);g.fill();g.fillStyle='#c9a86a';g.fillRect(-4,-12,8,10)}
    else if(kind==='dummy'||kind==='armor'){g.fillStyle='#9aa2ae';rr(g,-13,-20,26,34,8);g.fill();g.fillStyle='#6e7682';g.beginPath();g.arc(0,-26,10,0,7);g.fill()}
    else if(kind==='rune'){g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(0,0,16,0,7);g.stroke();g.beginPath();g.moveTo(0,-16);g.lineTo(14,10);g.lineTo(-14,10);g.closePath();g.stroke()}
    else if(kind==='coal'){g.fillStyle='#23262c';for(const[dx,dy]of[[-10,6],[0,-4],[11,7],[2,10]]){g.beginPath();g.arc(dx,dy,9,0,7);g.fill()}}
    g.restore();
  }
  function build(b){
    const sp=SPEC[b.id],geo=(window.__cityInteriors862&&window.__cityInteriors862.geo11[b.id])||{solids:[]};
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;
    const g=cv.getContext('2d');
    /* calm readable floor: large tiles/planks, low contrast */
    g.fillStyle=sp.floor[0];g.fillRect(0,0,W,H);
    const ts=176;
    for(let yy=0;yy<H/ts;yy++)for(let xx=0;xx<W/ts;xx++){
      if((xx+yy)%2){g.fillStyle=sp.floor[1];g.fillRect(xx*ts,yy*ts,ts,ts)}
      g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;g.strokeRect(xx*ts+1,yy*ts+1,ts-2,ts-2);
    }
    /* back wall + side walls */
    const grad=g.createLinearGradient(0,0,0,300);
    grad.addColorStop(0,sp.wall);grad.addColorStop(1,'rgba(0,0,0,.25)');
    g.fillStyle=sp.wall;g.fillRect(0,0,W,300);g.fillStyle=grad;g.fillRect(0,0,W,300);
    g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,0,64,H);g.fillRect(W-64,0,64,H);
    g.fillStyle=sp.trim;g.fillRect(0,292,W,8);g.fillRect(64,0,5,H);g.fillRect(W-69,0,5,H);
    /* windows with daylight + identity banners */
    for(const wx of[250,704,1158]){
      g.fillStyle='#bfe0f2';rr(g,wx-72,52,144,168,60);g.fill();
      g.fillStyle='rgba(255,244,200,.75)';rr(g,wx-58,66,116,140,48);g.fill();
      g.strokeStyle='#2c2118';g.lineWidth=8;rr(g,wx-72,52,144,168,60);g.stroke();
      g.beginPath();g.moveTo(wx,52);g.lineTo(wx,220);g.moveTo(wx-72,136);g.lineTo(wx+72,136);g.stroke();
    }
    for(const bx of[120,W-120])item(g,'banner',bx,150,2.2,sp.carpet);
    /* carpet path to the real south door */
    g.fillStyle=sp.carpet;rr(g,W/2-105,760,210,900,26);g.fill();
    g.strokeStyle=sp.trim;g.lineWidth=5;rr(g,W/2-105,760,210,900,26);g.stroke();
    g.fillStyle='rgba(255,255,255,.10)';
    for(let y=820;y<1620;y+=110)g.fillRect(W/2-80,y,160,10);
    /* south wall band + clear door */
    g.fillStyle=sp.wall;g.fillRect(0,H-150,W,150);
    g.fillStyle=sp.trim;g.fillRect(0,H-150,W,7);
    g.fillStyle='#3a2818';rr(g,W/2-95,H-148,190,148,70);g.fill();
    g.fillStyle='#6e4a26';rr(g,W/2-80,H-134,160,134,58);g.fill();
    g.strokeStyle='#2c1c0e';g.lineWidth=5;g.beginPath();g.moveTo(W/2,H-134);g.lineTo(W/2,H);g.stroke();
    g.fillStyle='#f2c14e';g.beginPath();g.arc(W/2-24,H-62,9,0,7);g.arc(W/2+24,H-62,9,0,7);g.fill();
    /* identity furniture exactly on collision footprints */
    geo.solids.forEach((r,i)=>{
      const x=r[0]*W,y=r[1]*H,w=(r[2]-r[0])*W,h=(r[3]-r[1])*H;
      const north=y<520;
      box(g,x+8,y+34,Math.max(60,w-16),Math.max(70,h-40),
        north?'#7a5c3a':'#6b4f31',north?'#54402a':'#4a3620',sp.trim);
      if(sp.kind==='stalls'){ /* market awning */
        g.fillStyle=i%2?sp.trim:sp.carpet;
        g.beginPath();g.moveTo(x-4,y+44);g.lineTo(x+w+4,y+44);g.lineTo(x+w-24,y-6);g.lineTo(x+24,y-6);g.closePath();g.fill();
        g.fillStyle='rgba(255,255,255,.35)';
        for(let s=0;s<5;s++)g.fillRect(x+18+s*(w-36)/5,y+2,(w-36)/10,36);
      }
      if(sp.kind==='stall'&&!north){ /* stable stall rails + horse */
        g.strokeStyle='#4a3620';g.lineWidth=9;
        for(let s=0;s<4;s++){g.beginPath();g.moveTo(x+16,y+70+s*54);g.lineTo(x+w-16,y+70+s*54);g.stroke()}
        item(g,'horse',x+w/2,y+h*.42,2.4,sp.trim);
      }
      const n=Math.max(2,Math.min(6,Math.round(w/130)));
      for(let k=0;k<n;k++){
        const kind=sp.items[(i+k)%sp.items.length];
        item(g,kind,x+w*(k+1)/(n+1),y+18,1.15,sp.trim);
      }
      if(north)item(g,sp.items[0],x+w/2,y-8,1.9,sp.trim);
    });
    /* warm light pools, calm */
    for(const[lx,ly]of[[220,420],[W-220,420],[W/2,900]]){
      const rg=g.createRadialGradient(lx,ly,10,lx,ly,330);
      rg.addColorStop(0,'rgba(255,214,140,.20)');rg.addColorStop(1,'rgba(255,214,140,0)');
      g.fillStyle=rg;g.fillRect(lx-330,ly-330,660,660);
    }
    cv._ready=true;cv.complete=true;cv.naturalWidth=W;cv.naturalHeight=H;
    return cv;
  }
  const prevPhoto=interiorPhoto;
  interiorPhoto=function(b,prio){
    if(!b||b.settlement||!SPEC[b.id])return prevPhoto(b,prio);
    return prevPhoto(b,prio); /* v1584 exact designed interior plate, never simple shapes over it */
    let cv=cache.get(b.id);
    if(!cv){cv=build(b);cache.set(b.id,cv);
      while(cache.size>3)cache.delete(cache.keys().next().value);}
    else{cache.delete(b.id);cache.set(b.id,cv)}
    return cv;
  };
  /* living overlay: separate animated entities per identity */
  const prevDraw=drawInterior;
  drawInterior=function(){
    prevDraw();
    if(typeof scene==='undefined'||scene!=='in'||!curB||curB.settlement||!SPEC[curB.id])return;
    const sp=SPEC[curB.id],t=(typeof T!=='undefined'?T:0);
    x.save();
    const flame=(fx,fy,s)=>{
      const f=1+Math.sin(t*13+fx)*.16;
      x.save();x.translate(fx,fy);x.scale(s,s*f);
      x.fillStyle='rgba(255,138,61,.92)';x.beginPath();
      x.moveTo(0,-46);x.quadraticCurveTo(24,-8,15,20);x.quadraticCurveTo(0,34,-15,20);
      x.quadraticCurveTo(-24,-8,0,-46);x.fill();
      x.fillStyle='rgba(255,215,94,.95)';x.beginPath();x.ellipse(0,10,10,18,0,0,7);x.fill();
      x.restore();
      x.save();x.globalCompositeOperation='lighter';
      const rg=x.createRadialGradient(fx,fy,6,fx,fy,190);
      rg.addColorStop(0,'rgba(255,170,80,.30)');rg.addColorStop(1,'rgba(255,170,80,0)');
      x.fillStyle=rg;x.fillRect(fx-190,fy-190,380,380);x.restore();
    };
    if(curB.id==='smith')flame(620,300,1.5);
    if(curB.id==='temple'){flame(704,300,1.7);flame(300,760,.9);flame(1108,760,.9)}
    if(curB.id==='inn')flame(704,330,1.1);
    if(curB.id==='alch'){ /* cauldron bubbles */
      for(let i=0;i<9;i++){
        const ph=(t*.35+i/9)%1;
        x.fillStyle='rgba(106,255,201,'+(0.75*(1-ph))+')';
        x.beginPath();x.arc(704+Math.sin(i*7.3)*46,470-ph*150,5+ph*9,0,7);x.fill();
      }
    }
    if(curB.id==='ench'){ /* floating crystals */
      for(let i=0;i<5;i++){
        const cx=330+i*185,cy=520+Math.sin(t*1.6+i*1.7)*22;
        x.save();x.globalCompositeOperation='lighter';
        const rg=x.createRadialGradient(cx,cy,4,cx,cy,90);
        rg.addColorStop(0,'rgba(201,154,255,.5)');rg.addColorStop(1,'rgba(201,154,255,0)');
        x.fillStyle=rg;x.fillRect(cx-90,cy-90,180,180);x.restore();
        item(x,'crystal',cx,cy,1.1,'#c99aff');
      }
    }
    /* calm dust motes in window light, every interior alive */
    x.fillStyle='rgba(255,240,200,.5)';
    for(let i=0;i<22;i++){
      const dx=(i*173+((t*14*(1+i%3))%1408))%1408;
      const dy=300+((i*211+t*9)%1250);
      x.globalAlpha=.16+.14*Math.sin(t*2+i);
      x.beginPath();x.arc(dx,dy,2.6,0,7);x.fill();
    }
    x.globalAlpha=1;x.restore();
  };
  window.__cityInteriorsRedesign1576={buildings:Object.keys(SPEC).length,
    identityInside:true,photoDownload:false,livingOverlay:true,
    collisionFromGeo11:true,newSql:false,extraButton:false};
})();
