/* v254: monster frame-sheet generation is queued one type per time slice.
   Building an 18/22-frame sheet for every newly seen type in the same frame
   caused an entry hitch; until its sheet is ready a monster is drawn from
   its own distinct body with planted shadow and gait bob, then swaps to the
   cached category sheet. No type is generated twice. */
const _sheetQueue254=[];const _sheetQueued254=new Set(),_sheetReady254=new Set();let _sheetLast254=0;
function _sheetKey254(def){return def?def.region+'-'+def.distinctCell:''}
function _drawDistinctBody254(def,px,py,size,dir,phase,state){
  const img=def&&def.distinctAtlas,cell=def&&def.distinctCell;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  if(img&&cell!==undefined&&plateReady(img)){
    const moving=state==='roam'||state==='chase'||state==='return';
    const bob=moving?Math.abs(Math.sin((phase||0)*Math.PI*2))*size*.035:0;
    const inset=(def.slot>=8)?10:6;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
    x.drawImage(img,(cell%8)*200+inset,Math.floor(cell/8)*200+inset,
      200-inset*2,200-inset*2,-size/2,-size-bob,size,size);
  }
  x.restore();return true;
}
const _drawMonsterFull254=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.distinctCell===undefined)
    return _drawMonsterFull254(def,px,py,size,dir,phase,state,alert);
  const key=_sheetKey254(def);
  const ready=_sheetReady254.has(key);
  if(ready)return _drawMonsterFull254(def,px,py,size,dir,phase,state,alert);
  if(!_sheetQueued254.has(key)){_sheetQueued254.add(key);_sheetQueue254.push(def);}
  const now=performance.now();
  if(_sheetQueue254.length&&now-_sheetLast254>55){
    _sheetLast254=now;
    const next=_sheetQueue254.shift();
    try{window.__monsterFrameInfo(next)}catch(e){}
    _sheetQueued254.delete(_sheetKey254(next));_sheetReady254.add(_sheetKey254(next));
    if(next===def)return _drawMonsterFull254(def,px,py,size,dir,phase,state,alert);
  }
  return _drawDistinctBody254(def,px,py,size,dir,phase,state);
};
window.__monsterSheetQueue254=function(){
  return{queued:_sheetQueue254.length,
    cached:typeof monsterSheets252!=='undefined'?Object.keys(monsterSheets252).length:0};
};
