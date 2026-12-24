import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-commons-v898.js','utf8');
assert(html.includes('outside-commons-v898'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
let panel='';
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000,actionT:0},entranceAnim:false,near:null,
 outsidePlots:[{district:3,plot:1,house_type:2},
   {district:3,plot:2,house_type:0}],
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 HOUSE_TYPES:['کلبه چوبی'],IT:'<div>',closeBtn:'</div>',
 fa:n=>String(n),openPanel:h=>{panel=h},tehranDay:()=>12,
 myPlot:()=>sandbox._mine||null,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
   w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,
     y:r.y+700+Math.floor((p-1)/10)*880}},
 drawEnvSpriteAt:()=>true,solidAt:()=>false,
 findNear:()=>sandbox._prevNear||null,
 interact:()=>{sandbox._prevInteract=(sandbox._prevInteract||0)+1}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
const W=sandbox.__outsideCommons898;
assert.equal(W.commons,10);
assert.equal(W.physicalBoard,true);
assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);
const detail=W.detail();
assert.equal(detail.length,70,'10 commons x7 separate entities');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
assert(W.near(10240,10000,1500).length<detail.length,
  'spatial grid culls static detail');
/* every common sits in the open lane between plot rows 4 and 5,
   clear of plot fences and district water bands */
for(let d=1;d<=10;d++){
  const c=W.centre(d),r=sandbox.districtRect(d);
  assert.equal(c.y,r.y+4660,'common in central lane band');
  assert(Math.abs(c.y-(r.y+1140))>1000,'north water clear');
  assert(Math.abs(c.y-(r.y+7300))>1000,'sky pond clear');
}
const c3=W.centre(3);
assert.equal(sandbox.solidAt(c3.x-360,c3.y-90),true,
  'identity tree footprint solid');
assert.equal(sandbox.solidAt(c3.x-180,c3.y+110),true,
  'bench footprint solid');
assert.equal(sandbox.solidAt(c3.x+180,c3.y+110),true,
  'lantern footprint solid');
assert.equal(sandbox.solidAt(c3.x,c3.y),false,
  'common centre open');
assert.equal(sandbox.solidAt(c3.x,c3.y+150),false,
  'soft flower never blocks');
assert.equal(sandbox.solidAt(c3.x-90,c3.y-150),false,
  'soft grass never blocks');
/* physical board through existing interact button */
sandbox.hero.x=c3.x;sandbox.hero.y=c3.y;
let near=sandbox.findNear();
assert.equal(near.type,'outsideCommon898');
assert.equal(near.district,3);
sandbox.interact();
assert(panel.includes('میدان محله تپه و معدن'),'board identity');
assert(panel.includes('تابلوی امروز محله'),'Tehran-day note');
assert(panel.includes('قطعه گرفته‌شده'),'board occupancy');
assert(panel.includes('نزدیک‌ترین قطعه خالی'),'board nearest empty');
assert(panel.includes('دارا نجار و مهرا معمار'),'board house flow');
assert(panel.includes('نشانه منطقه'),'board directions');
assert.equal(sandbox._prevInteract||0,0,'board handled physically');
/* person/landmark/house/gate beside you always wins */
sandbox._prevNear={type:'outsideLandmark897',x:c3.x,y:c3.y};
assert.equal(sandbox.findNear().type,'outsideLandmark897',
  'landmark guide wins');
sandbox._prevNear={type:'npc',x:c3.x,y:c3.y};
assert.equal(sandbox.findNear().type,'npc','npc wins');
/* plot you stand at wins; far plot does not steal the board */
sandbox._prevNear={type:'plot',x:c3.x+80,y:c3.y};
assert.equal(sandbox.findNear().type,'plot','own plot wins');
sandbox._prevNear={type:'plot',x:c3.x+900,y:c3.y};
assert.equal(sandbox.findNear().type,'outsideCommon898',
  'far plot does not steal common board');
sandbox._prevNear=null;
/* far from every common: previous interaction untouched */
sandbox.hero.x=10240;sandbox.hero.y=10000;
assert.equal(sandbox.findNear(),null);
sandbox.interact();
assert.equal(sandbox._prevInteract,1,'prev interact preserved');
/* depth entities near hero only */
sandbox.hero.x=c3.x;sandbox.hero.y=c3.y;
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<60,
  'near-only depth entities');
console.log('outside-commons-v898 ok: 10 physical neighbourhood commons, Tehran-day board, depth/footprint, lanes open, spatial grid FPS, no extra button/SQL');
