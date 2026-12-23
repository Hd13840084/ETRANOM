/* v285: flat scene plates are no longer loaded for play.
   v283/v284 removed them from the world renderer, but the old warm-up
   queue and minimap still fetched/decoded the city, settlement and
   region plates (about 0.45-1.2 MB each, six region plates per warm-up).
   That wasted memory/bandwidth on phones and could evict the atlases
   that are actually drawn. The minimap is now a cached schematic built
   from the same live scene data (wall, gates, buildings, centre, boss
   doors, housing districts); it also fixes the old minimap throwing in
   outside-city and boss-room scenes, where settlementPhoto(scene) had
   no settlement to read. Interior photos still warm near an entrance,
   because interiors really draw them. No extra button. */
warmQ.length=0;warmSeen.clear();warmOn=false;
warmScene=function(){};
warmNeighbours=function(){};
startWarm=function(){};
warmNear=function(n){
  if(n&&n.type==='entrance'&&n.b)interiorPhoto(n.b)};

let _miniKey285='',_miniBg285=null;
function miniSchematic285(){
  const sz=sceneSize(),mw=sz.w,mh=sz.h;
  const info=sceneInfo();
  const key=scene+'|'+(scene==='outside'&&typeof outsidePlots!=='undefined'
    ?outsidePlots.length:0);
  if(key!==_miniKey285||!_miniBg285){
    _miniKey285=key;
    _miniBg285=_miniBg285||document.createElement('canvas');
    _miniBg285.width=150;_miniBg285.height=116;
    const g=_miniBg285.getContext('2d');
    const X=v=>15+v/mw*120,Y=v=>18+v/mh*94;
    g.fillStyle='#16241c';g.fillRect(0,0,150,116);
    g.fillStyle=scene==='city'?'#2c4632':info?'#2a2438':
      scene==='outside'?'#24402c':scene==='bossroom'?'#241a33':'#2c4632';
    g.fillRect(15,18,120,94);
    g.strokeStyle='rgba(255,233,168,.55)';g.lineWidth=2;
    g.strokeRect(15,18,120,94);
    const dot=(px,py,c,r)=>{g.fillStyle=c;g.beginPath();
      g.arc(X(px),Y(py),r||3,0,7);g.fill()};
    const path=(pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w||3;
      g.lineCap='round';g.beginPath();
      pts.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):
        g.moveTo(X(p[0]),Y(p[1])));g.stroke()};
    if(scene==='city'){
      path([[1024,340],[1024,1680]],'#8a7a5a',5);
      path([[266,1040],[1782,1040]],'#8a7a5a',5);
      g.strokeStyle='#c9b489';g.lineWidth=3;g.beginPath();
      WALL_POLY.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):
        g.moveTo(X(p[0]),Y(p[1])));g.closePath();g.stroke();
      dot(FOUNTAIN.x,FOUNTAIN.y,'#7fd4e8',5);
      for(const gt of GATES)dot(gt.x,gt.y,'#ffd75e',4);
    }else if(SETTLEMENTS[scene]){
      const st=SETTLEMENTS[scene];
      path([st.gate,st.center],'#8a7a5a',5);
      for(const b of st.buildings)path([st.center,[b.x,b.y+58]],'#77684e',2);
      dot(st.center[0],st.center[1],'#7fd4e8',5);
      dot(st.gate[0],st.gate[1],'#ffd75e',4);
    }else if(info&&info.kind==='hub'){
      for(const gt of ZONE_GATES)path([[1024,1013],gt],'#77684e',3);
      path([[1024,1013],[1024,1780]],'#8a7a5a',4);
      for(const gt of ZONE_GATES)dot(gt[0],gt[1],'#ffd75e',4);
      dot(1024,1780,'#ffd75e',4);
    }else if(info){
      path([[1024,1780],[1024,300]],'#8a7a5a',5);
      dot(1024,1780,'#ffd75e',4);dot(1024,300,'#ffd75e',4);
      if(typeof BOSS_ROOM_POS!=='undefined'){
        dot(BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1],'#c07aff',5);
        if(info.zi===5)dot(420,470,'#ffcf4d',5)}
    }else if(scene==='bossroom'){
      g.strokeStyle='#c07aff';g.lineWidth=3;
      g.strokeRect(X(150),Y(330),X(1898)-X(150),Y(1770)-Y(330));
      dot(1024,470,'#ff5a5a',6);dot(1024,1740,'#ffd75e',4);
    }else if(scene==='outside'&&typeof DISTRICTS!=='undefined'){
      for(let d=1;d<=10;d++){
        const r=districtRect(d);
        g.fillStyle=DISTRICTS[d-1][1];g.globalAlpha=.72;
        g.fillRect(X(r.x),Y(r.y),X(r.x+r.w)-X(r.x),Y(r.y+r.h)-Y(r.y));
        g.globalAlpha=1;g.strokeStyle='rgba(255,233,168,.4)';
        g.lineWidth=1;g.strokeRect(X(r.x),Y(r.y),
          X(r.x+r.w)-X(r.x),Y(r.y+r.h)-Y(r.y))}
      path([[OUT_W/2,0],[OUT_W/2,OUT_H]],'#9a7d55',4);
      path([[0,OUT_H/2],[OUT_W,OUT_H/2]],'#9a7d55',4);
      if(typeof outsidePlots!=='undefined')
        for(const p of outsidePlots){
          const q=plotPos(p.district,p.plot);dot(q.x,q.y,'#ffe9a8',2.4)}
      dot(OUT_W/2,OUT_H-600,'#ffd75e',4);
    }
    if(scene!=='in'&&scene!=='outside'&&scene!=='bossroom')
      for(const b of placeBuildings()){
        g.fillStyle=b.roof||b.acc||'#d4af37';
        g.fillRect(X(b.x)-3,Y(b.y)-3,6,6)}
    g.fillStyle='#ffe9a8';g.font='900 11px Vazirmatn,Tahoma';
    g.textAlign='center';
    g.fillText(scene==='city'?'شمال ↑':scene==='in'?'داخل ساختمان':
      scene==='bossroom'?'اتاق باس':sceneName(scene),75,13);
  }
  return _miniBg285;
}
drawMini=function(){
  const m=$('miniCv').getContext('2d'),sz=sceneSize();
  m.drawImage(miniSchematic285(),0,0);
  if(scene!=='in'){
    m.fillStyle='#ff5a5a';m.beginPath();
    m.arc(15+hero.x/sz.w*120,18+hero.y/sz.h*94,4.5,0,7);m.fill();
    m.strokeStyle='#fff';m.lineWidth=1.6;m.stroke()}};
window.__noPlateLoad285={warmPlates:false,minimap:'schematic',
  outsideBossMinimap:true,interiorWarm:true};
