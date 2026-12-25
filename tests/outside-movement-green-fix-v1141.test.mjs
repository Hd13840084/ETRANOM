import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
// version sync
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1141"'),'meta v1141');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1141'"),'BUILD v1141');
assert.equal((idx.match(/\?v=1141/g)||[]).length,141,'all 141 assets v1141');
assert(!idx.includes('?v=1138'),'no stale asset version');
assert(out.includes('|v1141|'),'chunk suffix v1141');
// meadow stamp/overlay deleted, previous composition restored
for(const gone of ['function meadow1135','function grassGround1130',
  'function groundOverlay1133','function roadFringe1135','GRASS_PAL1130',
  'blobPatch1136'])
  assert(!out.includes(gone),'deleted '+gone);
assert(out.includes('g.globalAlpha=.88; /* v1139 restored v1128 district texture strength */'),
  'district texture .88 restored');
assert(!out.includes("x.fillStyle='#7fbc52'"),'no flat-green fault frame');
assert(out.includes('renderGround996(gx1133,ix0,iy0,ix1,iy1);continue;'),
  'missing chunk paints previous ground direct');
assert(out.includes('__groundFault1139'),'fault counted');
assert(out.includes("g.fillStyle='#9c8464'"),'warm cobble base v1113');
assert(out.includes("g.fillStyle='#1f7fc0'"),'blue canal first v1018');
// order in renderGround: texture -> detail -> stone roads -> canal
const rg=out.slice(out.indexOf('function renderGround996'),
  out.indexOf('let occSigCache1001'));
assert(rg.indexOf('DISTRICT_TEX[d-1]')<rg.indexOf('groundDetail1010(g,d'),
  'texture before detail');
assert(rg.indexOf('groundDetail1010(g,d')<rg.indexOf('stone996(g,ax-85'),
  'detail before cobble avenue');
assert(rg.indexOf('stone996(g,ax-85')<rg.indexOf("band997(0,'water')"),
  'cobble before canal water');
// loading: batch first frame kept, textures decode at boot
assert(out.includes('chunkBudget1114=99'),'v1127 batch chunks kept');
assert(idx.includes('warmOutside1114();'),'warm at boot always');
assert(!idx.includes('im1114.decode()'),'no early decode index');
assert(!out.includes('TEXIMG[k1114].decode()'),'no early decode module');
for(const t of ['outside-ground-water-v997.webp',
  'outside-ground-stone-v997.webp','outside-ground-root-v990.webp'])
  assert(idx.includes(t),'warm list '+t);
// identity entities kept, no extra button
assert(out.includes('panelLake1137')&&out.includes('panelFalls1138'),
  'v1137/v1138 identity kept');
assert(!out.includes('outsideLake1137Btn'),'no extra button');
// Execute shipped ground for district1 avenue+canal chunk, sample pixels
const slice=(a,b)=>out.slice(out.indexOf(a),out.indexOf(b));
function makeCtx(canvas){const ops=canvas.ops;
 return{canvas,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',lineWidth:1,
 lineCap:'',lineJoin:'',_tx:0,_ty:0,_sc:1,_stack:[],_path:[],_clip:null,
 save(){this._stack.push([this._tx,this._ty,this._sc,this.globalAlpha,this._clip,this.fillStyle])},
 restore(){const s=this._stack.pop();if(s)[this._tx,this._ty,this._sc,this.globalAlpha,this._clip,this.fillStyle]=s},
 scale(a){this._sc*=a},translate(x,y){this._tx+=x*this._sc;this._ty+=y*this._sc},
 rotate(){},setLineDash(){},beginPath(){this._path=[]},
 rect(x,y,w,h){this._path.push(['rect',x,y,w,h])},
 clip(){const r=this._path.find(p=>p[0]==='rect');if(r)this._clip=r.slice(1)},
 moveTo(x,y){this._path.push(['m',x,y])},lineTo(x,y){this._path.push(['l',x,y])},
 closePath(){},arc(x,y,r){this._path.push(['arc',x,y,r])},
 ellipse(x,y,rx,ry){this._path.push(['ellipse',x,y,rx,ry])},
 quadraticCurveTo(a,b,c,d){this._path.push(['q',a,b,c,d])},
 createRadialGradient(){return{addColorStop(){}}},
 createLinearGradient(){const gr={stops:[],addColorStop(o,c){gr.stops.push(c)}};return gr},
 createPattern(tile){return{__pattern:tile}},
 fillRect(x,y,w,h){ops.push({t:'rect',x:x*this._sc+this._tx,y:y*this._sc+this._ty,
   w:w*this._sc,h:h*this._sc,c:this.fillStyle,a:this.globalAlpha,clip:this._clip})},
 fill(){ops.push({t:'fill',path:[...this._path],c:this.fillStyle,a:this.globalAlpha,
   tx:this._tx,ty:this._ty,clip:this._clip})},
 stroke(){ops.push({t:'stroke',path:[...this._path],c:this.strokeStyle,
   a:this.globalAlpha,w:this.lineWidth,tx:this._tx,ty:this._ty,clip:this._clip})},
 drawImage(){}};}
globalThis.document={createElement(){const c={width:0,height:0,ops:[]};
 c.getContext=()=>c._ctx||(c._ctx=makeCtx(c));return c}};
globalThis.window={};
const DW=4096,DH=4054,W=20480,H=8108,CENTERS=[480,1240,2000,2760,3520],CANAL_Y=2325;
const WATER_DISTRICTS=new Set([1,2,3,4,5,6,7,8,9,10]);
const BRIDGES1011=[650,1370,2048,2726,3446];
const DISTRICT_TEX=Array(10).fill('rootGrass');
const rect996=d=>({x:((d-1)%5)*DW,y:Math.floor((d-1)/5)*DH,w:DW,h:DH});
const texture996=()=>null;
const plaza996=d=>{const r=rect996(d);return{x:r.x+DW/2,y:r.y+CANAL_Y}};
const hall996=(d,q)=>{const r=rect996(d);return{ring:{x:r.x+DW/2},baseY:r.y+CENTERS[q-1]+100}};
const stonePlaza1008=(g,x,y)=>stone996(g,x-520,y-300,x+520,y+300);
const stoneLane1020=(g,x0,x1,y)=>stone996(g,Math.min(x0,x1),y-40,Math.max(x0,x1),y+40);
const stonePath1017=(g,x,y0,y1)=>stone996(g,x-40,Math.min(y0,y1),x+40,Math.max(y0,y1));
const bedPath1020=(g,x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry)};
const bridgeGeom1011=()=>({len:200,half:90,rail:70});
const canalHalf997=()=>55;
const bridgeRoute1020=d=>{const r=rect996(d);return[{x:r.x+1370},{},{y:r.y+CANAL_Y-170},{y:r.y+CANAL_Y+170}]};
const fenceReady996=()=>false;
const canonicalPlots959=()=>[];
const GROUND_TINT1010=Array(10).fill('#3f7040'),GROUND_SPECK1010=Array(10).fill('#ffd75e');
eval(slice('const patternCache996','function groundDetail1010')+
 slice('function groundDetail1010','function bakeSoftProp1021')+
 slice('function renderGround996','let occSigCache1001')+
 ';globalThis.__render=renderGround996');
const cx=1536,cy=1792; // district1: avenue x2048, canal y2325, grass west
const chunk=document.createElement();chunk.width=chunk.height=1024;
const g=chunk.getContext();g.translate(-cx,-cy);
g.beginPath();g.rect(cx,cy,1024,1024);g.clip();
__render(g,cx,cy,cx+1024,cy+1024);
const ops=chunk.ops;
assert(ops.length>200,'complete first-frame ground ops '+ops.length);
const hex=c=>typeof c==='string'&&c[0]==='#'?
 [1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):
 (c&&c.stops&&c.stops.length?hex(c.stops[0]):null);
function inPoly(path,px,py,tx,ty){
 const pts=[];for(const p of path){
  if(p[0]==='m'||p[0]==='l')pts.push([p[1]+tx,p[2]+ty]);
  else if(p[0]==='rect')return px>=p[1]+tx&&px<=p[1]+p[3]+tx&&
    py>=p[2]+ty&&py<=p[2]+p[4]+ty;
  else if(p[0]==='ellipse'){const dx=(px-p[1]-tx)/p[3],dy=(py-p[2]-ty)/p[4];
    if(dx*dx+dy*dy<=1)return true}}
 let inside=false;
 for(let i=0,j=pts.length-1;i<pts.length;j=i++){
  const[xi,yi]=pts[i],[xj,yj]=pts[j];
  if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)inside=!inside}
 return inside}
function sample(wx,wy){let rgb=[0,0,0];
 for(const op of ops){const c=hex(op.c);if(!c)continue;
  let hit=false;
  if(op.t==='rect')hit=wx-cx>=op.x&&wx-cx<=op.x+op.w&&wy-cy>=op.y&&wy-cy<=op.y+op.h;
  else if(op.t==='fill')hit=inPoly(op.path,wx-cx,wy-cy,op.tx,op.ty);
  if(hit)rgb=rgb.map((v,i)=>v*(1-op.a)+c[i]*op.a)}
 return rgb.map(Math.round)}
const canal=sample(1700,2325),avenue=sample(2048,1950),grass=sample(1700,1950);
console.log('canal',canal,'avenue',avenue,'grass',grass,'ops',ops.length);
assert(canal[2]>canal[0]+40&&canal[2]>canal[1],'canal blue, not green-covered');
assert(avenue[0]>avenue[2]+25&&avenue[0]>avenue[1],'cobble warm brown readable');
assert(grass[1]>grass[0]&&grass[1]>grass[2],'grass green textured base');

// v1141 fault chain: broken plate, safe fillTex, order ground->entities, no flat fault
assert(!idx.includes("fillStyle='#6da344'"),'index fault never flat green');
assert(out.includes('img.naturalWidth>0'),'texture natural guard');
assert(out.includes('catch(e3){}'),'fault never propagates');
const draw=out.slice(out.indexOf('drawOutside=function(cam)'));
assert(draw.indexOf('drawGround996(vx0,vy0,vx1,vy1)')<draw.indexOf('entities996'),'ground before entities');
assert(draw.indexOf('entities996')<draw.indexOf('for(const e of ents)'),'entities drawn after ground');
// execute shipped fillTex996 with broken tile: must return false, not throw
eval(slice('const patternCache996','function roadDetail1111')+';globalThis.__fill=fillTex996');
const fakeG={createPattern(){throw new Error('InvalidStateError')},save(){},restore(){},fillRect(){},drawImage(){throw new Error('broken')}};
assert.equal(__fill(fakeG,{naturalWidth:0,width:0},0,0,100,100),false,'broken tile safe');
assert.equal(__fill(fakeG,null,0,0,100,100),false,'null tile safe');


// v1141 movement root: view cache deleted, no viewBox clamp, hero guaranteed
assert(!out.includes('groundView1133'),'view cache deleted');
assert(!out.includes('drawGroundView1133'),'view cache fn deleted');
assert(!out.includes('ex0=Math.max(ex0,viewBox.x0)'),'no viewBox clamp on ground');
assert(out.includes('hero never vanishes'),'hero fallback after ground');
assert(out.indexOf('hero never vanishes')>out.indexOf('for(const e of ents)'),
  'hero fallback after entity pass');
// movement sequence west/north crossing chunk boundaries in district 8
// (rect x8192 y4054, avenue x10240, canal y6379): shipped ground at each
// camera stop must keep blue canal + warm cobble + textured grass, and the
// flat base fill must be the FIRST op only (never a cover over the scene)
for(const [mx,my] of [[10240,6600],[9800,6400],[9200,6100],[8600,5800],[10240,5800]]){
  const c2=document.createElement();c2.width=c2.height=2048;
  const g2=c2.getContext();g2.translate(-(mx-1024),-(my-1024));
  __render(g2,mx-1024,my-1024,mx+1024,my+1024);
  const o2=c2.ops;assert(o2.length>200,'ground ops at '+mx+','+my);
  const baseIdx=o2.findIndex(o=>o.t==='rect'&&o.c==='#79b84a'&&o.w>=2000);
  assert(baseIdx===0,'flat base first only at '+mx+','+my+' idx '+baseIdx);
  const late=o2.slice(1).filter(o=>o.t==='rect'&&o.c==='#79b84a'&&o.w*o.h>500000);
  assert(!late.length,'no late flat-green cover at '+mx+','+my);
}
console.log('outside-movement-green-fix-v1141 ok');
