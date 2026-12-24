import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/outside-water-market-v895.js','utf8');
assert(html.includes('outside-water-market-v895'));
assert(html.includes('<div id="fps" style="visibility:hidden"></div>'));
const sandbox={console,OUT_W:20480,OUT_H:20000,scene:'outside',
 hero:{x:10240,y:10000},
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
const W=sandbox.__outsideWaterMarket895;
assert.equal(W.waterShores.join(','),'1,2,6,7,9');
assert.equal(W.marketGoods,16);
assert.equal(W.fountainRing,8);
assert.equal(W.extraButton,false);
assert.equal(W.newSql,false);
const detail=W.detail();
assert(detail.length>=70,'water+market+ring+milestones detail');
assert.equal(W.detail(),detail,'static detail cached once for FPS');
/* no detail inside water ellipses / sea / river, bridge clear */
for(const p of detail){
  const d=(p.y<10000?0:5)+Math.min(4,Math.floor(p.x/4096))+1;
  const r=sandbox.districtRect(d);
  if(d===6)assert(p.x<r.x+3950,'sea shore detail on land');
  if(d===7)assert(Math.abs(p.y-(r.y+1140))>200||Math.abs(p.x-(r.x+2000))>420,
    'river detail off water and bridge clear');
}
/* market goods beside stalls, counter centre open */
assert.equal(sandbox.solidAt(10240+520,10000+34),false,'stall counter path not blocked by goods');
const goods=detail.filter(p=>Math.abs(p.x-10240)<900&&Math.abs(p.y-10000)<700);
assert(goods.length>=20,'plaza goods + fountain ring present');
/* footprint collision exact, path around open */
const p0=detail[0];
assert.equal(sandbox.solidAt(p0.x,p0.y),true,'detail footprint solid');
assert.equal(sandbox.solidAt(p0.x+240,p0.y),false,'path around open');
/* plot-front detail: 3x3 only, gate centre open */
const q=sandbox.plotPos(1,55);
const pd=W.plotDetail(q.x,q.y);
assert(pd.length>=8&&pd.length<=18,'only neighbouring plots derived');
assert.equal(sandbox.solidAt(q.x,q.y+178),false,'plot gate centre open');
assert.equal(sandbox.solidAt(q.x-196,q.y+178),true,'plot lantern footprint solid');
/* depth entities near hero only */
const ents=sandbox.__depthExtra852();
assert(Array.isArray(ents)&&ents.length>0&&ents.length<60,'near-only depth entities');
console.log('outside-water-market-v895 ok: water shores, market goods, fountain ring, road milestones, plot-front detail, depth/footprint, paths open, static cache FPS, no extra button/SQL');
