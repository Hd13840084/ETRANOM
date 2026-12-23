/* v272 Region 3 hand-painted per-type sheets: 138/460 total.
   5 zone atlases lazy-loaded only in that zone, 12 frames/type. */
window.__monsterPainted.handPaintedSheets=138;
window.__monsterPainted.handPaintedRegions={1:46,2:46,3:46};
const paintedR3Atlases={};
function paintedR3Atlas(zi){
  if(!paintedR3Atlases[zi])paintedR3Atlases[zi]=loadPlate(new Image(),
    'assets/monsters-r3z'+zi+'-painted-v272.webp?v='+BUILD,'high');
  return paintedR3Atlases[zi]}
const _drawMonsterFull272=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.region!==3||!def.zi||def.slot===undefined)
    return _drawMonsterFull272(def,px,py,size,dir,phase,state,alert);
  const img=paintedR3Atlas(def.zi);
  if(!plateReady(img))
    return _drawMonsterFull272(def,px,py,size,dir,phase,state,alert);
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  let f;
  if(state==='dead'||state==='death')f=11;
  else if(state==='hurt')f=9;
  else if(attacking)f=6+Math.floor((T*2.2%1)*3)%3;
  else if(moving)f=Math.floor((((phase%1)+1)%1)*6)%6;
  else f=10;
  const row=def.zi<5?def.slot:[0,1,2,3,5,6,7,8,4,9][def.slot];
  const drawSize=size*1.22;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.50)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(img,f*192,row*192,192,192,
    -drawSize/2,-drawSize+drawSize*.035,drawSize,drawSize);
  x.restore();return true};
