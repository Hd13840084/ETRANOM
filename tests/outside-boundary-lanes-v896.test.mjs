import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-boundary-lanes-v896.js','utf8');
assert(html.includes('outside-boundary-lanes-v896'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000},outsidePlots:[],S:{},
 myPlot:()=>sandbox._mine||null,
 dist:(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2),
 districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,w:4096,h:10000}),
 plotPos:(d,p)=>{const r=sandbox.districtRect(d);
   return{x:r.x+320+((p-1)%10)*380,y:r.y+700+Math.floor((p-1)/10)*880}},
 plotAt:(px,py)=>{
   const col=Math.min(4,Math.max(0,Math.floor(px/4096)));
   const row=py<10000?0:1,d=row*5+col+1,r=sandbox.districtRect(d);
   const c=Math.min(9,Math.max(0,Math.round((px-r.x-320)/380)));
   const rw=Math.min(9,Math.max(0,Math.round((py-r.y-700)/880)));
   const p=rw*10+c+1,q=sandbox.plotPos(d,p);
   return{district:d,plot:p,x:q.x,y:q.y}},
 drawEnvSpriteAt:()=>true,solidAt:()=>false};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(js,sandbox);
const W=sandbox.__outsideBoundaryLanes896;
assert.equal(W.districtLanes,10);
assert.equal(W.borderCrossings,4);
assert.equal(W.visibleBoundary,true);
assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);
const detail=W.detail();
assert(detail.length>=190,'district lanes + border crossings + south approach');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
/* lane detail keeps clear of lake/pond/river/sky-pond rows */
for(const p of detail){
  const d=(p.y<10000?0:5)+Math.min(4,Math.floor(p.x/4096))+1;
  const r=sandbox.districtRect(d);
  if(d===1)assert(Math.abs(p.y-(r.y+1140))>300,'lake row clear');
  if(d===2)assert(Math.abs(p.y-(r.y+2020))>300,'blossom pond row clear');
  if(d===7)assert(Math.abs(p.y-(r.y+1140))>300,'river row clear');
  if(d===9)assert(Math.abs(p.y-(r.y+7300))>300,'sky pond row clear');
}
/* spatial grid: near query bounded, not the whole static set */
const nearPlaza=W.near(10240,10000,1500);
assert(nearPlaza.length<detail.length,'grid culls static detail');
/* border crossing: road centre open, marked pair footprint solid */
assert.equal(sandbox.solidAt(4096,10000),false,'main road centre open');
assert.equal(sandbox.solidAt(4096-90,10000-215),true,'border lantern solid');
/* visible boundary: segment solid, inside path open, gate centre open */
const west=W.boundary(300,5000);
assert(west.length>=10&&west.every(p=>p.x===110),'west boundary segments derived near only');
assert.equal(sandbox.solidAt(110,5040),true,'boundary segment footprint solid');
assert.equal(sandbox.solidAt(520,5000),false,'path inside boundary open');
assert.equal(sandbox.solidAt(10240,20000-110),false,'return gate centre open');
assert.equal(sandbox.solidAt(10800,20000-110),true,'south boundary segment solid');
/* empty-plot survey: 3x3 only, gate centre open, soft detail open */
const q=sandbox.plotPos(1,55);
const pd=W.plotDetail(q.x,q.y);
assert(pd.length>=8&&pd.length<=36,'only neighbouring plots derived');
assert.equal(sandbox.solidAt(q.x,q.y+165),false,'plot gate centre open');
assert.equal(sandbox.solidAt(q.x-128,q.y+128),true,'survey stone footprint solid');
assert.equal(sandbox.solidAt(q.x-128,q.y-128),false,'soft grass never blocks');
/* occupied plot gets no survey detail */
sandbox.outsidePlots=[{district:1,plot:55,house_type:1}];
const pd2=W.plotDetail(q.x,q.y);
assert(!pd2.some(p=>p.x===q.x-128&&p.y===q.y+128),'occupied plot survey removed');
/* own construction: material piles in yard corners, gate open */
sandbox.outsidePlots=[];
sandbox._mine={district:1,plot:55,type:0};
sandbox.S.houseBuild={district:1,plot:55,type:1,complete:false};
const pd3=W.plotDetail(q.x,q.y);
for(const t of['log','barrel','stone','lantern'])
  assert(pd3.some(p=>p.type===t&&Math.abs(p.x-q.x)<=140&&
    Math.abs(p.y-q.y)<=150),'construction pile '+t);
assert.equal(sandbox.solidAt(q.x,q.y+165),false,'construction gate centre open');
assert.equal(sandbox.solidAt(q.x-128,q.y+128),true,'log pile footprint solid');
/* depth entities near hero only */
sandbox._mine=null;sandbox.S.houseBuild=null;
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<90,
  'near-only depth entities');
console.log('outside-boundary-lanes-v896 ok: visible boundary, district lanes/borders, empty-plot survey, construction piles, depth/footprint, paths open, spatial grid FPS, no extra button/SQL');