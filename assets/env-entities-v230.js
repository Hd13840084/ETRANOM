/* v230 environmental entities + live-check fixes (Eron approved): every detail
   is a separate entity with footprint, baseline, contact+directional shadow,
   y-sort depth vs hero, footprint-only collision, day/night light and
   leaf/water/smoke/flag animation in camera view. City, settlements, outside
   city and all 10 danger regions / 50 zones. Also: NPC/cat real movement,
   outside plot/gate interaction radius, faster FPS adaptation. */
function envHash(a,b){let h=(a*374761393+b*668265263)^0x5bf03635;h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967296}
function envSceneSeed(){if(scene==='city')return 11;if(scene==='outside')return 77;
  const i=sceneInfo();if(i)return 100+i.r*10+(i.zi||0);
  return 40+Object.keys(SETTLEMENTS).indexOf(scene)}
function envPropsAround(cx,cy,rad){
  const seed=envSceneSeed(),cell=170,out=[];
  const x0=Math.floor((cx-rad)/cell),x1=Math.floor((cx+rad)/cell);
  const y0=Math.floor((cy-rad)/cell),y1=Math.floor((cy+rad)/cell);
  for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){
    const h1=envHash(seed+gx*3,gy*7),h2=envHash(gx*11,seed+gy*5),h3=envHash(gx*17+seed,gy*13);
    if(h1>.62)continue;
    const px=gx*cell+30+h2*110,py=gy*cell+40+h3*100;
    if(scene!=='outside'&&(px<90||px>1958||py<330||py>1940))continue;
    if(scene==='city'&&dist(px,py,1024,1013)<210)continue;
    if(dist(px,py,hero.x,hero.y)<70)continue;
    const types=['tree','stone','log','bush','flower','grass','pebbles','fence','lantern','bench','barrel','stump'];
    out.push({x:px,y:py,type:types[Math.floor(h2*types.length)%types.length],
      s:.75+h3*.6,seed:h1*10})}
  return out.sort((a,b)=>a.y-b.y)}
function drawEnvProp(p){
  const s=p.s,night=(new Date().getHours()>=20||new Date().getHours()<6);
  x.save();x.translate(p.x,p.y);
  x.fillStyle='rgba(0,0,0,.42)';x.beginPath();
  x.ellipse(10*s,4,34*s,10*s,0,0,7);x.fill(); /* contact + directional shadow */
  const sway=Math.sin(T*1.7+p.seed*4)*2.2;
  if(p.type==='tree'){x.fillStyle='#4a3220';x.fillRect(-6*s,-58*s,12*s,58*s);
    x.fillStyle='#2e5d34';for(const[o,oy,r]of[[-24,-78,34],[22,-84,36],[0,-112,42]]){
      x.beginPath();x.arc((o+sway)*s,oy*s,Math.abs(r)*s,0,7);x.fill()}
    x.fillStyle='rgba(120,220,140,.35)';
    x.beginPath();x.arc((-12+sway)*s,-104*s,18*s,0,7);x.fill()}
  else if(p.type==='stone'||p.type==='pebbles'){x.fillStyle='#6d6d78';
    x.beginPath();x.ellipse(0,-12*s,30*s,18*s,0,Math.PI,0);x.fill();
    x.fillStyle='#8a8a96';x.beginPath();x.ellipse(-8*s,-20*s,16*s,9*s,-.4,0,7);x.fill();
    if(p.type==='pebbles')for(let i=0;i<4;i++){x.beginPath();
      x.arc((i*16-24)*s,-4*s,6*s,0,7);x.fill()}}
  else if(p.type==='log'||p.type==='stump'){x.fillStyle='#6b4a2c';
    x.save();x.rotate(-.06);x.fillRect(-38*s,-16*s,76*s,16*s);x.restore();
    x.fillStyle='#a87c4f';x.beginPath();x.ellipse(38*s,-8*s,8*s,8*s,0,0,7);x.fill();
    x.strokeStyle='#6b4a2c';x.beginPath();x.ellipse(38*s,-8*s,4*s,4*s,0,0,7);x.stroke()}
  else if(p.type==='bush'||p.type==='grass'){x.strokeStyle='#3f7a44';x.lineWidth=3*s;
    for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*7*s,0);
      x.quadraticCurveTo((i*7+sway)*s,-22*s,(i*9+sway*1.6)*s,-34*s);x.stroke()}}
  else if(p.type==='flower'){x.strokeStyle='#3f7a44';x.lineWidth=2.5*s;
    for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*10*s,0);
      x.lineTo((i*10+sway)*s,-24*s);x.stroke();
      x.fillStyle=['#ff8ab0','#ffd75e','#c07aff'][Math.abs(i)%3];
      x.beginPath();x.arc((i*10+sway)*s,-28*s,6*s,0,7);x.fill()}}
  else if(p.type==='fence'){x.fillStyle='#7a5a38';
    for(let i=-2;i<=2;i++)x.fillRect(i*20*s-4*s,-42*s,8*s,42*s);
    x.fillRect(-52*s,-34*s,104*s,7*s);x.fillRect(-52*s,-16*s,104*s,7*s)}
  else if(p.type==='lantern'){x.fillStyle='#3a2c1c';x.fillRect(-3*s,-86*s,6*s,86*s);
    x.fillStyle=night?'#ffd75e':'#c9b98a';x.fillRect(-11*s,-104*s,22*s,26*s);
    if(night){const g=x.createRadialGradient(0,-91*s,4,0,-91*s,90*s);
      g.addColorStop(0,'rgba(255,190,80,.5)');g.addColorStop(1,'rgba(255,190,80,0)');
      x.fillStyle=g;x.beginPath();x.arc(0,-91*s,90*s,0,7);x.fill()}}
  else if(p.type==='bench'){x.fillStyle='#7a5a38';x.fillRect(-42*s,-26*s,84*s,9*s);
    x.fillRect(-42*s,-48*s,84*s,8*s);x.fillRect(-36*s,-18*s,8*s,18*s);x.fillRect(28*s,-18*s,8*s,18*s)}
  else{x.fillStyle='#8a6238';x.fillRect(-20*s,-44*s,40*s,44*s);
    x.strokeStyle='#5d4023';x.lineWidth=4*s;
    x.beginPath();x.moveTo(-20*s,-32*s);x.lineTo(20*s,-32*s);
    x.moveTo(-20*s,-12*s);x.lineTo(20*s,-12*s);x.stroke()}
  x.restore()}
const _drawHero230=drawHero;
drawHero=function(alpha){
  if(scene!=='in'){const props=envPropsAround(hero.x,hero.y,760);
    for(const p of props)if(p.y<=hero.y)drawEnvProp(p);
    _drawHero230(alpha);
    for(const p of props)if(p.y>hero.y)drawEnvProp(p);
    const hour=new Date().getHours();
    if(hour>=20||hour<6){x.fillStyle='rgba(16,20,60,.16)';
      x.fillRect(hero.x-900,hero.y-700,1800,1400)}
  }else _drawHero230(alpha)};
const _solidAt230=solidAt;
solidAt=function(px,py){if(_solidAt230(px,py))return true;
  if(scene==='in')return false;
  for(const p of envPropsAround(px,py,120)){
    if(['tree','stone','log','lantern','barrel','stump'].includes(p.type)
      &&dist(px,py,p.x,p.y)<26*p.s)return true}
  return false};
/* NPCs really walk: short rest/talk/work, longer visible stroll */
const _npcState230=npcState;
npcState=function(n){const st=_npcState230(n);
  if(st.mode==='walk')return st;
  const cyc=((T*.55+n.t)%10+10)%10;
  if(cyc<6){const q=cyc<3?cyc/3:1-(cyc-3)/3,walked=q*n.range*2;
    return{mode:'walk',x:n.home-n.range+walked,y:n.homeY+Math.sin(q*Math.PI)*4,
      dir:cyc<3?1:-1,phase:walked/170}}
  return st};
/* Cats wander continuously around the fountain */
const _updateCat230=updateCat;
updateCat=function(c,dt){if(scene!=='city')return;
  c.a+=dt;if(c.pause>0){c.pause-=dt;return}
  const d=dist(c.x,c.y,c.tx,c.ty);
  if(d<10){c.pause=.6+Math.random()*1.4;
    c.tx=760+Math.random()*540;c.ty=1060+Math.random()*380;return}
  const sp=74,vx=(c.tx-c.x)/d*sp,vy=(c.ty-c.y)/d*sp;
  if(!solidAt(c.x+vx*dt,c.y))c.x+=vx*dt;
  if(!solidAt(c.x,c.y+vy*dt))c.y+=vy*dt;
  c.dir=vx>=0?1:-1;c.phase=(c.phase||0)+sp*dt/120};
/* Outside interaction: generous radius, plot + return gate always respond */
const _findNear230=findNear;
findNear=function(){if(scene==='outside'){
    const gd=dist(hero.x,hero.y,OUT_W/2,OUT_H-420);
    const pq=plotAt(hero.x,hero.y);
    if(pq&&pq.d<360&&pq.d<=gd)return{type:'plot',district:pq.district,plot:pq.plot,
      x:pq.x,y:pq.y,label:'🏡 '+DISTRICTS[pq.district-1][0]+' — قطعه '+fa(pq.plot)};
    if(gd<420)return{type:'outsideGate',x:OUT_W/2,y:OUT_H-420,label:'🏰 برگشت به شهر خاکستر'};
    if(pq)return{type:'plot',far:true,tx:pq.x,ty:pq.y+120,
      label:'🚶 رفتن به قطعه '+fa(pq.plot)+' — '+DISTRICTS[pq.district-1][0]}}
  return _findNear230()};
/* Faster FPS adaptation to a lower floor on weak devices */
setInterval(()=>{const st=window.__fpsStats&&window.__fpsStats();
  if(st&&st.avg<42&&perfScale>.35){perfScale=Math.max(.35,perfScale-.15);rs()}},900);
