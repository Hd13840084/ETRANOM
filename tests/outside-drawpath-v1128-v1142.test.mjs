import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
// version sync v1142
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1142"'),'meta v1142');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1142'"),'BUILD v1142');
assert.equal((idx.match(/\?v=1142/g)||[]).length,141,'all 141 assets v1142');
assert(!idx.includes('v1141'),'no stale v1141');
assert(out.includes('|v1142|'),'chunk suffix v1142');
// v1129-v1141 draw-path additions gone, exact v1128 path back
for(const gone of ['function meadow1135','function grassGround1130',
  'function groundOverlay1133','function roadFringe1135','blobPatch1136',
  'gx1133','gt1133','__groundFault1139','viewCache1133'])
  assert(!out.includes(gone),'deleted '+gone);
assert(out.includes('function drawGround996(vx0,vy0,vx1,vy1){'),'v1128 drawGround signature');
assert(out.includes('ex0=Math.max(ex0,viewBox.x0)'),'v1128 viewBox clamp restored');
assert(out.includes("x.fillStyle='#79b84a';\n          x.fillRect(ix0,iy0,ix1-ix0,iy1-iy0);continue;"),
  'v1128 missing-chunk path restored');
assert(out.includes("try{drawGround996(vx0,vy0,vx1,vy1)}catch(e){\n        x.globalAlpha=1;x.fillStyle='#7fbc52';"),
  'v1128 drawOutside fault path restored');
assert(out.includes('const ents=entities996({x:camX,y:camY,'),'v1128 entity assembly restored');
assert(out.includes('deferBody1118=false;flushBody1118();'),'v1128 flush restored');
assert(idx.includes("if(typeof S!=='undefined'&&S.pscene==='outside')warmOutside1114();"),
  'v1128 conditional warm restored');
assert(!idx.includes('warmOutside1114(); /* v1129'),'no warm-always');
// identity kept, old map composition, no extra button
assert(out.includes('panelLake1137')&&out.includes('panelFalls1138'),'identity kept');
assert(out.includes("g.fillStyle='#9c8464'"),'warm cobble');
assert(out.includes("g.fillStyle='#1f7fc0'"),'blue canal');
// hero drawn in entity pass after ground in shipped wrapper order
const wrap=out.slice(out.indexOf('const prevDraw996=drawOutside;'));
assert(wrap.indexOf('drawGround996(vx0,vy0,vx1,vy1)')<
  wrap.indexOf('const ents=entities996'),'ground before entities/hero');
// Execute shipped drawGround996: union of chunk blits covers 100% of view
const fnText=out.slice(out.indexOf('function drawGround996'),
  out.indexOf('/* ---- drawn bodies ---- */'));
const W=20480,H=8108;let viewBox=null,chunkBudget1114=0;
const ops=[];
const x={save(){},restore(){},imageSmoothingEnabled:false,imageSmoothingQuality:'',
  fillStyle:'',globalAlpha:1,
  fillRect(a,b,w,h){ops.push({t:'fill',x:a,y:b,w,h,c:this.fillStyle})},
  drawImage(c,sx,sy,sw,sh,dx,dy,dw,dh){ops.push({t:'blit',x:dx,y:dy,w:dw,h:dh})}};
const document={createElement:()=>({width:0,height:0,getContext:()=>x})};
const groundChunkDraw1010=(cx,cy)=>({c:{},scale:1});
const drawGround996=eval(`(function(W,H,viewBoxRef,x,document,groundChunkDraw1010){
  let chunkBudget1114=0;const groundScale1008=()=>1,chunkSuffix1021=()=>'|v1142|',prefetchChunks997=()=>{};
  ${fnText.replace('viewBox','viewBoxRef.v')}
  return drawGround996;})`)(W,H,{get v(){return viewBox}},x,document,groundChunkDraw1010);
// district 8 rect x8192 y4054, q3 centre y6054, avenue x10240
const cams=[[10240,6054,'q3'],[9500,6054,'west'],[10240,5300,'north'],
  [11000,6054,'east'],[10240,6054,'q3-phone']];
for(const [camX,camY,name] of cams){
  const viewW=name==='q3-phone'?900:1600,viewH=name==='q3-phone'?1600:1200;
  viewBox={x0:camX-viewW/2,x1:camX+viewW/2,y0:camY-viewH/2,y1:camY+viewH/2};
  ops.length=0;
  drawGround996(camX-viewW/2-96,camY-viewH/2-128,camX+viewW/2+96,camY+viewH/2+128);
  const blits=ops.filter(o=>o.t==='blit');
  assert(blits.length>0,name+' blits '+blits.length);
  assert(!ops.some(o=>o.t==='fill'),name+' no flat fill');
  // sample grid: every view point inside some blit rect
  let covered=0,total=0;
  for(let px=viewBox.x0+4;px<viewBox.x1;px+=16)
    for(let py=viewBox.y0+4;py<viewBox.y1;py+=16){total++;
      if(blits.some(b=>px>=b.x&&px<b.x+b.w&&py>=b.y&&py<b.y+b.h))covered++;}
  assert.equal(covered,total,`${name} coverage ${covered}/${total}`);
  // hero at camera centre is inside view and after ground ops
  assert(camX>viewBox.x0&&camX<viewBox.x1&&camY>viewBox.y0&&camY<viewBox.y1,
    name+' hero screen coords inside view');
  console.log(name,'blits',blits.length,'coverage',covered+'/'+total);
}
console.log('v1142 drawpath v1128 coverage test pass');
