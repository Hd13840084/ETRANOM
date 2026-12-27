/* v1582 danger regions redesign: all 10 regions x 5 areas (+hubs)
   with own identity entities, living ambient particles and REAL
   sharp lights. Day keeps each region identity readable; night is
   complete dark blue-purple and every light has a bright defined
   core, tight steep halo and a defined pool on the ground (Eron:
   lights were blurry/unreal). Light sprites are pre-rendered once
   per colour and culled to the view for FPS. Collision, gates,
   monsters, bosses and loot are untouched. No extra button, no
   new SQL. Same 10-minute game clock as city/settlements/outside. */
(function(){
  if(typeof drawRegionScene!=='function')return;
  const ID=[
    {accent:'255,122,44', deep:'#3a1c10', kind:'ember',  particle:'ember'},
    {accent:'110,255,190',deep:'#0e2a22', kind:'reed',   particle:'bubble'},
    {accent:'150,210,255',deep:'#16283e', kind:'ice',    particle:'snow'},
    {accent:'110,220,255',deep:'#10303e', kind:'salt',   particle:'spray'},
    {accent:'255,220,130',deep:'#3a2c10', kind:'glass',  particle:'glint'},
    {accent:'150,255,170',deep:'#12301e', kind:'shroom', particle:'spore'},
    {accent:'255,205,110',deep:'#2e2412', kind:'gear',   particle:'dust'},
    {accent:'255,92,44',  deep:'#38120c', kind:'lava',   particle:'ember'},
    {accent:'190,235,255',deep:'#14283e', kind:'frost',  particle:'snow'},
    {accent:'205,170,255',deep:'#241238', kind:'star',   particle:'star'}];
  /* side spots only: centre corridor, gates and mob points stay open */
  const SPOTS=[[300,620],[1748,620],[260,980],[1788,980],
    [340,1400],[1708,1400],[520,430],[1528,430],[480,1760],
    [1568,1760],[240,760],[1808,760],[620,1180],[1428,1180],
    [760,300],[1288,300],[700,900],[1348,900],[700,1500],[1348,1500]];
  function hour(){return window.__gameHour1580!==undefined?
    window.__gameHour1580:((Date.now()/1000)%1800)/1800*24}
  function darkness(h){
    if(h>=19.5||h<5)return 1;
    if(h>=18)return (h-18)/1.5;
    if(h<6.5)return 1-(h-5)/1.5;
    return 0}
  function hash(a,b){let n=(a*374761393+b*668265263)^0x5bf03635;
    n=(n^(n>>13))*1274126177;return ((n^(n>>16))>>>0)/4294967295}
  /* pre-rendered sharp-light sprites: bright core + tight halo */
  const sprites={};
  function lightSprite(rgb){
    if(sprites[rgb])return sprites[rgb];
    const c=document.createElement('canvas');c.width=c.height=192;
    const g=c.getContext('2d');
    const gr=g.createRadialGradient(96,96,0,96,96,96);
    gr.addColorStop(0,'rgba(255,253,240,1)');
    gr.addColorStop(0.07,'rgba('+rgb+',.95)');
    gr.addColorStop(0.30,'rgba('+rgb+',.38)');
    gr.addColorStop(0.62,'rgba('+rgb+',.12)');
    gr.addColorStop(1,'rgba('+rgb+',0)');
    g.fillStyle=gr;g.fillRect(0,0,192,192);
    g.fillStyle='rgba(255,255,248,1)';
    g.beginPath();g.arc(96,96,5,0,7);g.fill();
    /* defined pool of light on the ground */
    const p=document.createElement('canvas');p.width=256;p.height=112;
    const pg=p.getContext('2d');
    pg.translate(128,56);pg.scale(1,0.42);
    const pgr=pg.createRadialGradient(0,0,0,0,0,128);
    pgr.addColorStop(0,'rgba('+rgb+',.46)');
    pgr.addColorStop(0.55,'rgba('+rgb+',.22)');
    pgr.addColorStop(0.88,'rgba('+rgb+',.06)');
    pgr.addColorStop(1,'rgba('+rgb+',0)');
    pg.fillStyle=pgr;pg.beginPath();pg.arc(0,0,128,0,7);pg.fill();
    sprites[rgb]={glow:c,pool:p};
    return sprites[rgb]}
  let lights=0;
  function sharpLight(px,py,r,rgb,alpha,poolY){
    const s=lightSprite(rgb);
    x.save();x.globalCompositeOperation='lighter';
    x.globalAlpha=Math.min(1,alpha);
    x.drawImage(s.pool,px-r*1.15,(poolY===undefined?py+34:poolY)-r*0.5,
      r*2.3,r*1.0);
    x.drawImage(s.glow,px-r,py-r,r*2,r*2);
    x.restore();lights++}
  function entity(kind,px,py,scale,id,dark,t,seed){
    const s=scale,sway=Math.sin(t*1.7+seed)*2.2;
    x.save();
    x.fillStyle='rgba(0,0,0,.34)';
    x.beginPath();x.ellipse(px,py+4,30*s,8*s,0,0,7);x.fill();
    const acc='rgba('+id.accent+',1)';
    if(kind==='ember'||kind==='lava'){
      x.strokeStyle='#241612';x.lineWidth=9*s;x.lineCap='round';
      x.beginPath();x.moveTo(px,py);x.lineTo(px+sway,py-96*s);
      x.moveTo(px+sway*.6,py-58*s);x.lineTo(px-34*s,py-92*s);
      x.moveTo(px+sway*.8,py-76*s);x.lineTo(px+36*s,py-108*s);x.stroke();
      x.fillStyle=acc;
      for(let i=0;i<5;i++){const a=seed+i*1.7;
        x.beginPath();x.arc(px+Math.cos(a)*30*s+sway,
          py-(78+((i*23)%38))*s,3.4*s,0,7);x.fill()}
    }else if(kind==='reed'){
      x.strokeStyle='#1d4632';x.lineWidth=4*s;x.lineCap='round';
      for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(px+i*11*s,py);
        x.quadraticCurveTo(px+i*13*s+sway,py-52*s,
          px+i*16*s+sway*1.6,py-(92-Math.abs(i)*13)*s);x.stroke();
        x.fillStyle=acc;x.beginPath();
        x.arc(px+i*16*s+sway*1.6,py-(92-Math.abs(i)*13)*s,4*s,0,7);x.fill()}
    }else if(kind==='ice'||kind==='frost'||kind==='glass'||kind==='salt'||kind==='star'){
      for(let i=-1;i<=1;i++){
        const h=(kind==='star'?118:96-Math.abs(i)*26)*s,w=17*s;
        x.fillStyle=i===0?'rgba('+id.accent+',.88)':'rgba('+id.accent+',.55)';
        x.beginPath();x.moveTo(px+i*24*s-w,py);
        x.lineTo(px+i*24*s+sway*.4,py-h);
        x.lineTo(px+i*24*s+w,py);x.closePath();x.fill();
        x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.6*s;
        x.beginPath();x.moveTo(px+i*24*s+sway*.4,py-h);
        x.lineTo(px+i*24*s,py);x.stroke()}
      if(kind==='star'){x.fillStyle='#fff3c9';
        x.beginPath();x.arc(px+sway*.4,py-126*s,6*s,0,7);x.fill()}
    }else if(kind==='shroom'){
      x.fillStyle='#e8e2d2';x.fillRect(px-7*s,py-52*s,14*s,52*s);
      x.fillStyle='rgba('+id.accent+',.92)';
      x.beginPath();x.ellipse(px+sway*.5,py-56*s,44*s,24*s,0,Math.PI,0);
      x.fill();
      x.fillStyle='rgba(255,255,240,.95)';
      for(let i=0;i<5;i++){x.beginPath();
        x.arc(px+(-26+i*13)*s+sway*.5,py-(62+((i*17)%14))*s,3.6*s,0,7);
        x.fill()}
      x.fillStyle='#d8d2c2';x.fillRect(px+30*s,py-30*s,9*s,30*s);
      x.fillStyle='rgba('+id.accent+',.8)';
      x.beginPath();x.ellipse(px+34*s,py-33*s,24*s,14*s,0,Math.PI,0);x.fill();
    }else if(kind==='gear'){
      x.strokeStyle='#4a3a22';x.lineWidth=10*s;
      x.beginPath();x.arc(px,py-58*s,40*s,0,7);x.stroke();
      x.strokeStyle=acc;x.lineWidth=6*s;
      for(let i=0;i<8;i++){const a=t*.25+i*Math.PI/4+seed;
        x.beginPath();x.moveTo(px+Math.cos(a)*34*s,py-58*s+Math.sin(a)*34*s);
        x.lineTo(px+Math.cos(a)*50*s,py-58*s+Math.sin(a)*50*s);x.stroke()}
      x.fillStyle='#2c2114';x.fillRect(px-5*s,py-58*s,10*s,58*s);
      x.strokeStyle='#ffe9b0';x.lineWidth=4*s;x.lineCap='round';
      const a1=t*.5+seed,a2=t*.08+seed;
      x.beginPath();x.moveTo(px,py-58*s);
      x.lineTo(px+Math.cos(a1)*26*s,py-58*s+Math.sin(a1)*26*s);
      x.moveTo(px,py-58*s);
      x.lineTo(px+Math.cos(a2)*18*s,py-58*s+Math.sin(a2)*18*s);x.stroke();
    }
    x.restore();
    if(dark>.04)
      sharpLight(px,py-64*s,92*s,id.accent,.62*dark,py+10*s);
  }
  function particles(kind,id,camX,camY,vw,vh,dark,t,r,zi){
    const n=dark>.04?44:30;
    for(let i=0;i<n;i++){
      const seed=hash(r*31+zi,i*7+3);
      let px=camX-vw/2+((seed*997+t*(9+(i%5)*3))%vw);
      let py=camY-vh/2+((hash(i,r+zi)*613+
        (kind==='ember'||kind==='bubble'||kind==='spore'?-t*16:t*13))%vh);
      if(py<camY-vh/2)py+=vh;
      const tw=.35+.65*Math.abs(Math.sin(t*1.9+i*1.37));
      x.save();
      x.globalAlpha=(dark>.04?.95:.55)*tw;
      x.fillStyle='rgba('+id.accent+',1)';
      if(kind==='snow'||kind==='spray'){
        x.fillStyle='rgba(240,248,255,1)';
        x.beginPath();x.arc(px,py,2.3,0,7);x.fill();
      }else if(kind==='bubble'){
        x.strokeStyle='rgba('+id.accent+',.95)';x.lineWidth=1.6;
        x.beginPath();x.arc(px,py,4.6,0,7);x.stroke();
        x.fillStyle='rgba(255,255,255,.9)';
        x.beginPath();x.arc(px-1.5,py-1.5,1.3,0,7);x.fill();
      }else if(kind==='star'||kind==='glint'){
        x.fillRect(px-1,py-6,2,12);x.fillRect(px-6,py-1,12,2);
        x.fillStyle='#ffffff';x.beginPath();x.arc(px,py,2,0,7);x.fill();
      }else{
        x.beginPath();x.arc(px,py,kind==='ember'?2.7:2.2,0,7);x.fill();
        x.fillStyle='rgba(255,255,246,.95)';
        x.beginPath();x.arc(px,py,1.1,0,7);x.fill();
      }
      x.restore();
    }
  }
  const prev=drawRegionScene;
  drawRegionScene=function(cam){
    prev(cam);
    try{
      const info=typeof sceneInfo==='function'?sceneInfo():null;
      if(!info)return;
      const r=info.r,zi=info.kind==='zone'?info.zi:0;
      const id=ID[r-1],h=hour(),dark=darkness(h),t=performance.now()/1000;
      const camX=cam&&cam.x!=null?cam.x:hero.x;
      const camY=cam&&cam.y!=null?cam.y:hero.y;
      const vw=(cam&&cam.viewW)||1600,vh=(cam&&cam.viewH)||1200;
      const vx0=camX-vw/2-180,vx1=camX+vw/2+180;
      const vy0=camY-vh/2-220,vy1=camY+vh/2+220;
      lights=0;
      if(dark>0){
        /* complete dark night; lights are painted after this */
        x.save();
        x.fillStyle='rgba(5,7,30,'+(.60*dark)+')';
        x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
        x.fillStyle='rgba(34,14,66,'+(.20*dark)+')';
        x.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
        x.restore();
      }
      /* identity entities, area variation, boss area stronger */
      let entities=0;
      const boost=zi===5?1.28:zi===0?1.08:0.92+zi*0.05;
      SPOTS.forEach((sp,i)=>{
        const dx=((r*41+zi*67+i*31)%97)-48;
        const dy=((r*29+zi*43+i*19)%73)-36;
        const px=sp[0]+dx,py=sp[1]+dy;
        if(px<vx0||px>vx1||py<vy0||py>vy1)return;
        entity(id.kind,px,py,(0.82+hash(i,r+zi)*0.42)*boost,
          id,dark,t,i*1.31+r);
        entities++;
      });
      /* entrance braziers: sharp warm light at the south gate */
      for(const bx of[884,1164]){
        if(bx<vx0||bx>vx1||1760<vy0||1760>vy1)continue;
        x.save();x.fillStyle='#2c2438';
        x.fillRect(bx-5,1696,10,64);
        x.beginPath();x.moveTo(bx-24,1696);x.lineTo(bx+24,1696);
        x.lineTo(bx+13,1672);x.lineTo(bx-13,1672);x.closePath();x.fill();
        x.restore();entities++;
        if(dark>.04)sharpLight(bx,1662,128,'255,176,72',.9*dark,1772);
      }
      particles(id.particle,id,camX,camY,vw,vh,dark,t,r,zi);
      if(dark>.25){
        /* stars + moon, sharp points */
        for(let i=0;i<70;i++){
          const sx=camX-vw/2+hash(i,91)*vw;
          const sy=camY-vh/2+hash(i,57)*vh*.5;
          x.save();
          x.globalAlpha=dark*(.35+.65*Math.abs(Math.sin(t*.9+i)));
          x.fillStyle='#eaf0ff';x.fillRect(sx,sy,2,2);x.restore();
        }
        sharpLight(camX+vw/2-92,camY-vh/2+82,74,'190,210,255',.8*dark,
          camY-vh/2+150);
        x.save();x.fillStyle='rgba(244,247,255,'+(.96*dark)+')';
        x.beginPath();x.arc(camX+vw/2-92,camY-vh/2+82,17,0,7);x.fill();
        x.fillStyle='rgba(190,204,232,'+(.75*dark)+')';
        x.beginPath();x.arc(camX+vw/2-99,camY-vh/2+75,4,0,7);x.fill();
        x.beginPath();x.arc(camX+vw/2-84,camY-vh/2+90,3,0,7);x.fill();
        x.restore();
      }
      /* hero lantern: hero stays clearly visible at night */
      if(dark>.04&&typeof hero!=='undefined'){
        sharpLight(hero.x,hero.y-58,150,'255,214,140',.55*dark,hero.y+16);
        try{drawHeroRing();drawHero(1)}catch(e){}
      }
      /* compact identity plaque at the entrance, never over the hero */
      if(1024>vx0&&1024<vx1&&1908>vy0&&1908<vy1&&
         typeof REGIONS!=='undefined'){
        const R=REGIONS[r-1];
        const txt=R.icon+' '+R.name+(zi?' — '+R.zones[zi-1]:'');
        x.save();x.font='900 25px Vazirmatn,Tahoma';
        const w=Math.min(760,x.measureText(txt).width+56);
        x.fillStyle='rgba(16,12,30,.88)';
        x.strokeStyle='rgba('+id.accent+',.95)';x.lineWidth=2.4;
        x.beginPath();
        if(x.roundRect)x.roundRect(1024-w/2,1878,w,58,14);
        else x.rect(1024-w/2,1878,w,58);
        x.fill();x.stroke();
        x.fillStyle='#fff6df';x.textAlign='center';x.textBaseline='middle';
        x.fillText(txt,1024,1908,w-36);
        x.restore();
      }
      window.__dangerRedesign1582={regions:10,areas:50,hubs:10,
        region:r,area:zi,identity:id.kind,entities,lights,
        dark:Math.round(dark*100)/100,hour:Math.round(h*100)/100,
        sharpLights:true,cachedSprites:true,extraButton:false,
        newSql:false};
    }catch(e){
      window.__dangerRedesign1582Error=String(e&&e.message||e)}
  };
  window.__dangerIdentity1582=ID.map((v,i)=>({region:i+1,kind:v.kind,
    particle:v.particle,accent:v.accent}));
})();
/* v1582 sky archipelago: 6 islands x 4 areas, identity accent and
   complete dark night with sharp real lights (same clock). */
(function(){
  if(typeof drawSky1233!=='function')return;
  const ACC=['255,214,140','150,220,255','205,170,255',
    '255,140,70','190,220,255','255,225,150'];
  const KIND=['dawn','storm','crystal','fire','moon','crown'];
  function hour(){return window.__gameHour1580!==undefined?
    window.__gameHour1580:((Date.now()/1000)%1800)/1800*24}
  function darkness(h){if(h>=19.5||h<5)return 1;
    if(h>=18)return (h-18)/1.5;if(h<6.5)return 1-(h-5)/1.5;return 0}
  const sprites={};
  function sprite(rgb){if(sprites[rgb])return sprites[rgb];
    const c=document.createElement('canvas');c.width=c.height=192;
    const g=c.getContext('2d');
    const gr=g.createRadialGradient(96,96,0,96,96,96);
    gr.addColorStop(0,'rgba(255,253,240,1)');
    gr.addColorStop(.07,'rgba('+rgb+',.95)');
    gr.addColorStop(.30,'rgba('+rgb+',.38)');
    gr.addColorStop(.62,'rgba('+rgb+',.12)');
    gr.addColorStop(1,'rgba('+rgb+',0)');
    g.fillStyle=gr;g.fillRect(0,0,192,192);
    g.fillStyle='#fffff8';g.beginPath();g.arc(96,96,5,0,7);g.fill();
    sprites[rgb]=c;return c}
  const prev=drawSky1233;
  drawSky1233=function(cam){
    prev(cam);
    try{
      if(typeof scene==='undefined'||scene!=='sky')return;
      const q=(typeof S!=='undefined'&&S.sky1233)||{region:1,area:1};
      const r=Math.min(6,Math.max(1,q.region||1));
      const a=Math.min(4,Math.max(1,q.area||1));
      const acc=ACC[r-1],h=hour(),dark=darkness(h);
      const t=performance.now()/1000;
      const camX=cam&&cam.x!=null?cam.x:hero.x;
      const camY=cam&&cam.y!=null?cam.y:hero.y;
      const vw=(cam&&cam.viewW)||1600,vh=(cam&&cam.viewH)||1200;
      let lights=0;
      if(dark>0){x.save();
        x.fillStyle='rgba(5,7,34,'+(.58*dark)+')';
        x.fillRect(camX-vw/2-160,camY-vh/2-160,vw+320,vh+320);
        x.fillStyle='rgba(40,16,80,'+(.18*dark)+')';
        x.fillRect(camX-vw/2-160,camY-vh/2-160,vw+320,vh+320);
        x.restore()}
      const spots=[[420,620],[1628,620],[360,1120],[1688,1120],
        [620,420],[1428,420],[620,1560],[1428,1560],[1024,360]];
      for(let i=0;i<spots.length;i++){
        const px=spots[i][0]+((r*37+a*53+i*29)%61)-30;
        const py=spots[i][1]+((r*23+a*41+i*17)%49)-24;
        if(px<camX-vw/2-160||px>camX+vw/2+160||
           py<camY-vh/2-180||py>camY+vh/2+180)continue;
        const sway=Math.sin(t*1.6+i*1.4)*2;
        x.save();x.fillStyle='rgba(0,0,0,.32)';
        x.beginPath();x.ellipse(px,py+4,28,8,0,0,7);x.fill();
        x.fillStyle='rgba('+acc+',.9)';
        x.beginPath();x.moveTo(px-16,py);
        x.lineTo(px+sway,py-104);x.lineTo(px+16,py);x.closePath();x.fill();
        x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.6;
        x.beginPath();x.moveTo(px+sway,py-104);x.lineTo(px,py);x.stroke();
        x.restore();
        if(dark>.04){x.save();x.globalCompositeOperation='lighter';
          x.globalAlpha=.72*dark;
          x.drawImage(sprite(acc),px-92,py-164,184,184);x.restore();
          lights++}
      }
      for(let i=0;i<42;i++){
        const px=camX-vw/2+((i*211.7+t*(10+i%5))%vw);
        const py=camY-vh/2+((i*97.3+Math.sin(t+i)*24)%vh);
        x.save();x.globalAlpha=(dark>.04?.95:.55)*
          (.35+.65*Math.abs(Math.sin(t*1.8+i)));
        x.fillStyle='rgba('+acc+',1)';
        x.fillRect(px-1,py-6,2,12);x.fillRect(px-6,py-1,12,2);
        x.fillStyle='#fff';x.beginPath();x.arc(px,py,2,0,7);x.fill();
        x.restore()}
      if(dark>.04&&typeof hero!=='undefined'){
        x.save();x.globalCompositeOperation='lighter';
        x.globalAlpha=.55*dark;
        x.drawImage(sprite('255,214,140'),hero.x-150,hero.y-208,300,300);
        x.restore();lights++;
        try{drawHeroRing();drawHero(1)}catch(e){}}
      window.__skyRedesign1582={islands:6,areas:24,region:r,area:a,
        identity:KIND[r-1],lights,dark:Math.round(dark*100)/100,
        hour:Math.round(h*100)/100,sharpLights:true,
        extraButton:false,newSql:false};
    }catch(e){window.__skyRedesign1582Error=String(e&&e.message||e)}
  };
})();
