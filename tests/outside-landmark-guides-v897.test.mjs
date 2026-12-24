import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-landmark-guides-v897.js','utf8');
assert(html.includes('outside-landmark-guides-v897'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
let panel='';
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000,actionT:0},entranceAnim:false,near:null,
 outsidePlots:[{district:3,plot:1,house_type:2},
   {district:3,plot:2,house_type:0}],
 DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
 HOUSE_TYPES:['کلبه چوبی'],IT:'<div>',closeBtn:'</div>',
 fa:n=>String(n),openPanel:h=>{panel=h},
 myPlot:()=>sandbox._mine||null,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
   w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,
     y:r.y+700+Math.floor((p-1)/10)*880}},
 drawEnvSpriteAt:()=>true,solidAt:()=>false,
 findNear:()=>sandbox._prevNear||null,interact:()=>{sandbox._prevInteract=(sandbox._prevInteract||0)+1}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
const W=sandbox.__outsideLandmarkGuides897;
assert.equal(W.landmarks,10);
assert.equal(W.districtGroves,40);
assert.equal(W.landmarkAvenues,8);
assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);
const detail=W.detail();
assert.equal(detail.length,140,'40 groves x3 + 10 avenue pairs');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
/* groves keep clear of lake/blossom pond/river/sky pond/sea */
for(const p of detail){
  const d=(p.y<10000?0:5)+Math.min(4,Math.floor(p.x/4096))+1;
  const r=sandbox.districtRect(d);
  if(d===1)assert(Math.abs(p.y-(r.y+1140))>300,'lake clear');
  if(d===2)assert(Math.abs(p.y-(r.y+2020))>300,'blossom pond clear');
  if(d===6)assert(p.x<r.x+3950-300,'sea clear');
  if(d===7)assert(Math.abs(p.y-(r.y+1140))>300,'river clear');
  if(d===9)assert(Math.abs(p.y-(r.y+7300))>300,'sky pond clear');
}
/* spatial grid: near query bounded, not the whole static set */
assert(W.near(10240,10000,1500).length<detail.length,
  'grid culls static detail');
/* grove footprint solid, vertical lane centre + soft ground open */
const r1=sandbox.districtRect(1);
const gx=r1.x+130+2*380,gy=r1.y+260+4*880;
assert.equal(sandbox.solidAt(gx-150,gy),true,'grove tree solid');
assert.equal(sandbox.solidAt(gx,gy),false,'vertical lane centre open');
assert.equal(sandbox.solidAt(gx,gy+76),false,'soft flower never blocks');
/* landmark avenue flanks entrance, centre open */
const f3=W.front(3),s3={x:f3.x,y:f3.y-190};
assert.equal(sandbox.solidAt(s3.x-380,s3.y+560),true,
  'avenue stone footprint solid');
assert.equal(sandbox.solidAt(s3.x,s3.y+560),false,
  'avenue centre open');
assert.equal(sandbox.solidAt(f3.x,f3.y),false,
  'landmark front itself open');
/* physical guide: existing interact at landmark front */
sandbox.hero.x=f3.x;sandbox.hero.y=f3.y;
let near=sandbox.findNear();
assert.equal(near.type,'outsideLandmark897');
assert.equal(near.district,3);
sandbox.interact();
assert(panel.includes('معدن آهن سرد'),'guide identity');
assert(panel.includes('قطعه گرفته‌شده'),'guide occupancy');
assert(panel.includes('نزدیک‌ترین قطعه خالی'),'guide nearest empty');
assert(panel.includes('دارا نجار و مهرا معمار'),'guide house flow');
assert(panel.includes('نگهبان منطقه'),'guide directions');
assert.equal(sandbox._prevInteract||0,0,'guide handled physically');
/* a person/house/gate beside you always wins over the guide */
sandbox._prevNear={type:'npc',x:f3.x,y:f3.y};
assert.equal(sandbox.findNear().type,'npc','npc wins');
/* the plot you are standing at wins; a far plot does not */
sandbox._prevNear={type:'plot',x:f3.x+80,y:f3.y};
assert.equal(sandbox.findNear().type,'plot','own plot wins');
sandbox._prevNear={type:'plot',x:f3.x+900,y:f3.y};
assert.equal(sandbox.findNear().type,'outsideLandmark897',
  'far plot does not steal landmark guide');
sandbox._prevNear=null;
/* far from every landmark: previous interaction untouched */
sandbox.hero.x=10240;sandbox.hero.y=10000;
assert.equal(sandbox.findNear(),null);
sandbox.interact();
assert.equal(sandbox._prevInteract,1,'prev interact preserved');
/* depth entities near hero only */
sandbox.hero.x=gx;sandbox.hero.y=gy;
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<60,
  'near-only depth entities');
console.log('outside-landmark-guides-v897 ok: 10 physical landmark guides, district groves, landmark avenues, depth/footprint, paths open, spatial grid FPS, no extra button/SQL');
