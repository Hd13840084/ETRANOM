import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
// version sync v1143
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1143"'),'meta v1143');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1143'"),'BUILD v1143');
assert.equal((idx.match(/\?v=1143/g)||[]).length,141,'all 141 assets v1143');
assert(!idx.includes('?v=1142'),'no stale asset version');
assert(out.includes('|v1143|'),'chunk suffix v1143');
// root guards shipped
assert(idx.includes('im.decode().then(fin).catch(()=>{if(im.complete&&im.naturalWidth>0)fin()})'),
  'decode rejection never marks broken plate ready');
assert(idx.includes('im._decoded&&im.complete&&im.naturalWidth>0'),
  'plateReady requires real pixels');
assert(!out.includes("x.fillStyle='#7fbc52'"),'no flat-green fault frame');
assert(!out.includes("x.fillStyle='#79b84a';\n          x.fillRect(ix0"),
  'no flat-green missing chunk');
assert(out.includes('renderGround996(x,ix0,iy0,ix1,iy1)'),
  'missing chunk paints exact old ground direct');
assert(out.includes('panelLake1137')&&out.includes('panelFalls1138'),
  'v1137/v1138 identity kept');
// texture asset paths exist in repo, exact case
for(const t of ['outside-ground-city-v990.webp','outside-ground-root-v990.webp',
  'outside-ground-grain-v990.webp','outside-ground-iron-v990.webp',
  'outside-ground-stone-v997.webp','outside-ground-water-v997.webp']){
  assert(out.includes('assets/'+t),'TEX path '+t);
  assert(fs.existsSync('assets/'+t),'asset exists '+t);
}
// Execute shipped texture996/fillTex996/renderGround996
const slice=(a,b)=>out.slice(out.indexOf(a),out.indexOf(b));
function makeCtx(canvas,patternThrows){const ops=canvas.ops;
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
 createPattern(tile){if(patternThrows)throw new Error('InvalidStateError broken image');
   return{__pattern:tile}},
 fillRect(x,y,w,h){ops.push({t:'rect',x:x*this._sc+this._tx,y:y*this._sc+this._ty,
   w:w*this._sc,h:h*this._sc,c:this.fillStyle,a:this.globalAlpha,clip:this._clip})},
 fill(){ops.push({t:'fill',path:[...this._path],c:this.fillStyle,a:this.globalAlpha,
   tx:this._tx,ty:this._ty,clip:this._clip})},
 stroke(){ops.push({t:'stroke',path:[...this._path],c:this.strokeStyle,
   a:this.globalAlpha,w:this.lineWidth,tx:this._tx,ty:this._ty,clip:this._clip})},
 drawImage(){ops.push({t:'img'})}};}
let patternThrows=false;
globalThis.document={createElement(){const c={width:0,height:0,ops:[]};
 c.getContext=()=>c._ctx||(c._ctx=makeCtx(c,patternThrows));return c}};
globalThis.window={};
const DW=4096,DH=4054,W=20480,H=8108,CENTERS=[480,1240,2000,2760,3520],CANAL_Y=2325;
const WATER_DISTRICTS=new Set([1,2,3,4,5,6,7,8,9,10]);
const BRIDGES1011=[650,1370,2048,2726,3446];
const DISTRICT_TEX=Array(10).fill('rootGrass');
const rect996=d=>({x:((d-1)%5)*DW,y:Math.floor((d-1)/5)*DH,w:DW,h:DH});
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
// broken plate: decode rejected yet _decoded true, no pixels (live v1142)
const broken={complete:true,naturalWidth:0,width:0,height:0,_decoded:true};
const good={complete:true,naturalWidth:512,width:512,height:512,_decoded:true};
let TEXIMG={rootGrass:broken,stone:broken,water:broken,ironGround:broken,grainGrass:broken};
const plateReady=im=>!!(im&&im._decoded&&im.complete&&im.naturalWidth>0);
eval(slice('function texture996','let texSigCache1034')+
 slice('const patternCache996','function groundDetail1010')+
 slice('function groundDetail1010','function bakeSoftProp1021')+
 slice('function renderGround996','let occSigCache1001')+
 ';globalThis.__render=renderGround996;globalThis.__tex=texture996;globalThis.__fill=fillTex996');
assert.equal(__tex('rootGrass'),null,'broken plate never a texture');
const cx=1536,cy=1792; // district1: avenue x2048, canal y2325
function runGround(){const chunk=document.createElement();
 chunk.width=chunk.height=1024;const g=chunk.getContext();
 g.translate(-cx,-cy);g.beginPath();g.rect(cx,cy,1024,1024);g.clip();
 __render(g,cx,cy,cx+1024,cy+1024);return chunk.ops}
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
function sampler(ops){return(wx,wy)=>{let rgb=[0,0,0];
 for(const op of ops){const c=hex(op.c);if(!c)continue;
  let hit=false;
  if(op.t==='rect')hit=wx-cx>=op.x&&wx-cx<=op.x+op.w&&wy-cy>=op.y&&wy-cy<=op.y+op.h;
  else if(op.t==='fill')hit=inPoly(op.path,wx-cx,wy-cy,op.tx,op.ty);
  if(hit)rgb=rgb.map((v,i)=>v*(1-op.a)+c[i]*op.a)}
 return rgb.map(Math.round)}}
function assertGround(ops,label){
 assert(ops.length>200,label+' complete ground ops '+ops.length);
 const sample=sampler(ops);
 const canal=sample(1700,2325),avenue=sample(2048,1950),grass=sample(1700,1950);
 console.log(label,'canal',canal,'avenue',avenue,'grass',grass,'ops',ops.length);
 assert(canal[2]>canal[0]+40&&canal[2]>canal[1],label+' canal blue unconditional');
 assert(avenue[0]>avenue[2]+25&&avenue[0]>avenue[1],label+' cobble warm unconditional');
 assert(grass[1]>grass[0]&&grass[1]>grass[2],label+' grass detail green');
 // no opaque flat-green cover after base: last full-chunk rect is base only
 const full=ops.filter(o=>o.t==='rect'&&o.w>=1024&&o.h>=1024&&o.a>=.99);
 assert(full.length<=1,label+' no late opaque cover '+full.length);
}
// case 1: broken textures everywhere (live v1142 root)
assertGround(runGround(),'broken-texture');
// case 2: pixels present but createPattern throws (InvalidStateError)
TEXIMG={rootGrass:good,stone:good,water:good,ironGround:good,grainGrass:good};
patternThrows=true;
assert.equal(__fill(makeCtx({ops:[]},true),good,0,0,100,100),false,
  'fillTex pattern throw returns false, never throws');
assertGround(runGround(),'pattern-throws');
// case 3: normal texture paints pattern layer + exact old ground
patternThrows=false;
const ops3=runGround();
assert(ops3.some(o=>o.c&&o.c.__pattern===good),'normal texture pattern painted');
assertGround(ops3,'normal-texture');
console.log('outside-ground-layers-v1143 ok');
