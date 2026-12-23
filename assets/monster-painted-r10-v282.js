/* v282 Region 10 hand-painted per-type sheets: 460/460 total.
   5 zone atlases lazy-loaded only in that zone, 12 frames/type. */
window.__monsterPainted.handPaintedSheets=460;
window.__monsterPainted.handPaintedRegions={1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46};
const paintedR10Atlases={};
function paintedR10Atlas(zi){
  if(!paintedR10Atlases[zi])paintedR10Atlases[zi]=loadPlate(new Image(),
    'assets/monsters-r10z'+zi+'-painted-v282.webp?v='+BUILD,'high');
  return paintedR10Atlases[zi]}
const _drawMonsterFull282=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.region!==10||!def.zi||def.slot===undefined)
    return _drawMonsterFull282(def,px,py,size,dir,phase,state,alert);
  const img=paintedR10Atlas(def.zi);
  if(!plateReady(img))
    return _drawMonsterFull282(def,px,py,size,dir,phase,state,alert);
  const moving=state==='roam'||state==='chase'||state==='return';
  const attacking=state==='attack'||alert>=1;
  let f;
  if(state==='dead'||state==='death')f=11;
  else if(state==='hurt')f=9;
  else if(attacking)f=6+Math.floor((T*2.2%1)*3)%3;
  else if(moving)f=Math.floor((((phase%1)+1)%1)*6)%6;
  else f=10;
  const row=def.slot,drawSize=size*1.22;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.50)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(img,f*192,row*192,192,192,
    -drawSize/2,-drawSize+drawSize*.035,drawSize,drawSize);
  x.restore();return true};
