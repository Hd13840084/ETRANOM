import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1131"'),'meta v1131');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1131'"),'BUILD v1131');
assert.equal((idx.match(/\?v=1131/g)||[]).length,141,'all 141 assets v1131');
assert(!idx.includes('?v=1130'),'no stale asset version');
assert(out.includes('|v1131|'),'chunk suffix v1131');
const gg=out.slice(out.indexOf('function grassGround1130'),out.indexOf('const patternCache996'));
assert(gg.includes('g.drawImage(stamp,px,py,512,512)'),'stamp direct drawImage tiling');
assert(!gg.includes('fillTex996'),'stamp never via pattern cache');
assert(out.indexOf('groundDetail1010(g,d,ix0,iy0,ix1,iy1);')<
  out.indexOf('grassGround1130(g,d,ix0,iy0,ix1,iy1);'),'stamp after detail, last over meadow');
assert(!out.includes("x.fillStyle='#7fbc52'"),'flat-green catch gone');
assert(out.includes('__groundFault1131'),'ground faults counted');
// Execute shipped renderGround996 for region8 q5 chunk, rasterise
// FINAL chunk ops (stamp drawImage tiles included), variance down4.
const slice=(a,b)=>out.slice(out.indexOf(a),out.indexOf(b));
function makeCtx(canvas){const ops=canvas.ops;
 return{canvas,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'',lineJoin:'',
 _tx:0,_ty:0,_sc:1,_stack:[],_path:[],_clip:null,
 save(){this._stack.push([this._tx,this._ty,this._sc,this.globalAlpha,this._clip])},
 restore(){const s=this._stack.pop();if(s)[this._tx,this._ty,this._sc,this.globalAlpha,this._clip]=s},
 scale(a){this._sc*=a},translate(x,y){this._tx+=x*this._sc;this._ty+=y*this._sc},
 beginPath(){this._path=[]},rect(x,y,w,h){this._path.push(['rect',x,y,w,h])},
 clip(){const r=this._path.find(p=>p[0]==='rect');if(r)this._clip=r.slice(1)},
 moveTo(x,y){this._path.push(['m',x,y])},lineTo(x,y){this._path.push(['l',x,y])},
 closePath(){},arc(x,y,r){this._path.push(['arc',x,y,r])},
 ellipse(x,y,rx,ry){this._path.push(['ellipse',x,y,rx,ry])},
 quadraticCurveTo(a,b,c,d){this._path.push(['q',a,b,c,d])},
 createRadialGradient(){return{addColorStop(){}}},
 createLinearGradient(){return{addColorStop(){}}},
 createPattern(tile){return{__pattern:tile}},
 fillRect(x,y,w,h){ops.push({t:'rect',x:x*this._sc+this._tx,y:y*this._sc+this._ty,w:w*this._sc,h:h*this._sc,c:this.fillStyle,a:this.globalAlpha,clip:this._clip,tx:this._tx,ty:this._ty})},
 fill(){ops.push({t:'fill',path:[...this._path],c:this.fillStyle,a:this.globalAlpha,tx:this._tx,ty:this._ty,clip:this._clip})},
 stroke(){ops.push({t:'stroke',path:[...this._path],c:this.strokeStyle,a:this.globalAlpha,w:this.lineWidth,tx:this._tx,ty:this._ty,clip:this._clip})},
 drawImage(tile,dx,dy,dw,dh){ops.push({t:'img',tile,dx:dx*this._sc+this._tx,dy:dy*this._sc+this._ty,dw:dw*this._sc,dh:dh*this._sc,a:this.globalAlpha,clip:this._clip,tx:this._tx,ty:this._ty})}};}
globalThis.document={createElement(){const c={width:0,height:0,ops:[]};
 c.getContext=()=>c._ctx||(c._ctx=makeCtx(c));return c}};
globalThis.window={};
const DW=4096,DH=4054,W=20480,H=8108,CENTERS=[480,1240,2000,2760,3520],CANAL_Y=2325;
const WATER_DISTRICTS=new Set([8]),BRIDGES1011=[650,1370,2048,2726,3446];
const DISTRICT_TEX=Array(10).fill('rootGrass');
const rect996=d=>({x:((d-1)%5)*DW,y:Math.floor((d-1)/5)*DH,w:DW,h:DH});
const texture996=()=>null;
const plaza996=d=>{const r=rect996(d);return{x:r.x+DW/2,y:r.y+CANAL_Y}};
const hall996=(d,q)=>{const r=rect996(d);return{ring:{x:r.x+DW/2},baseY:r.y+CENTERS[q-1]+100}};
const stone996=(g,x0,y0,x1,y1)=>{g.save();g.globalAlpha=1;g.fillStyle='#9c8464';g.fillRect(x0,y0,x1-x0,y1-y0);g.restore()};
const stonePlaza1008=(g,x,y)=>stone996(g,x-520,y-300,x+520,y+300);
const stoneLane1020=(g,x0,x1,y)=>stone996(g,Math.min(x0,x1),y-40,Math.max(x0,x1),y+40);
const stonePath1017=(g,x,y0,y1)=>stone996(g,x-40,Math.min(y0,y1),x+40,Math.max(y0,y1));
const bedPath1020=(g,x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry)};
const bridgeGeom1011=()=>({len:200,half:90,rail:70});
const canalHalf997=()=>55;
const bridgeRoute1020=d=>{const r=rect996(d);return[{x:r.x+1370},{},{y:r.y+CANAL_Y-170},{y:r.y+CANAL_Y+170}]};
const fenceReady996=()=>false;
const GROUND_TINT1010=Array(10).fill('#3f7040'),GROUND_SPECK1010=Array(10).fill('#ffd75e');
eval(slice('const GRASS_PAL1130','function roadDetail1111')+
 slice('function groundDetail1010','function bakeSoftProp1021')+
 slice('function renderGround996','let occSigCache1001')+
 ';globalThis.__render=renderGround996');
const cx=10240,cy=7168; // region8 q5 chunk
const chunk=document.createElement();chunk.width=chunk.height=1024;
const g=chunk.getContext();g.translate(-cx,-cy);
g.beginPath();g.rect(cx,cy,1024,1024);g.clip();
__render(g,cx,cy,cx+1024,cy+1024);
const ops=chunk.ops;
const stampOps=ops.filter(o=>o.t==='img');
assert(stampOps.length>=4,'stamp tiles drawn into final chunk '+stampOps.length);
const roadIdx=ops.findIndex(o=>o.t==='rect'&&o.c==='#9c8464');
assert(ops.indexOf(stampOps[0])<roadIdx,'stamp under roads');
// rasterise final chunk 1024, stamp tile ops replayed at tile offset
const N=1024,img=new Float32Array(N*N*3);
const hex=c=>typeof c==='string'&&c[0]==='#'?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null;
function blend(x,y,rgb,a){x=Math.round(x);y=Math.round(y);
 if(x<0||y<0||x>=N||y>=N||!rgb)return;const o=(y*N+x)*3;
 for(let i=0;i<3;i++)img[o+i]=img[o+i]*(1-a)+rgb[i]*a;}
function replay(ops,ox,oy,alphaMul,clip){
 for(const op of ops){
  if(op.t==='rect'){const rgb=hex(op.c);if(!rgb)continue;
   const x0=Math.max(0,Math.floor(op.x+ox)),x1=Math.min(N,Math.ceil(op.x+op.w+ox));
   const y0=Math.max(0,Math.floor(op.y+oy)),y1=Math.min(N,Math.ceil(op.y+op.h+oy));
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)blend(x,y,rgb,op.a*alphaMul);}
  else if(op.t==='img'){replay(op.tile.ops,op.dx+ox,op.dy+oy,alphaMul*op.a,clip)}
  else if(op.t==='fill'){const rgb=hex(op.c);if(!rgb)continue;
   for(const p of op.path){if(p[0]==='ellipse'){
    const ex=p[1]+op.tx+ox,ey=p[2]+op.ty+oy;
    for(let y=Math.max(0,ey-p[4]|0);y<Math.min(N,ey+p[4]);y++)
     for(let x=Math.max(0,ex-p[3]|0);x<Math.min(N,ex+p[3]);x++){
      const dx=(x-ex)/p[3],dy=(y-ey)/p[4];
      if(dx*dx+dy*dy<=1)blend(x,y,rgb,op.a*alphaMul)}}}}
  else if(op.t==='stroke'){const rgb=hex(op.c);if(!rgb)continue;
   let px=null,py=null;
   for(const p of op.path){
    if(p[0]==='m'){px=p[1]+op.tx+ox;py=p[2]+op.ty+oy}
    else if(p[0]==='q'){const qx=p[1]+op.tx+ox,qy=p[2]+op.ty+oy,
      ex=p[3]+op.tx+ox,ey=p[4]+op.ty+oy;
     for(let s=0;s<=12;s++){const u=s/12;
      const x=(1-u)*(1-u)*px+2*(1-u)*u*qx+u*u*ex;
      const y=(1-u)*(1-u)*py+2*(1-u)*u*qy+u*u*ey;
      const r=Math.max(1,Math.round((op.w||2)/2));
      for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)
       blend(x+dx,y+dy,rgb,op.a*alphaMul)}
     px=ex;py=ey}
    else if(p[0]==='l'){px=p[1]+op.tx+ox;py=p[2]+op.ty+oy}}}
}
}
replay(ops,0,0,1,null);
const M=N/4,lum=[];
for(let y=0;y<M;y++)for(let x=0;x<M;x++){let r=0,gg=0,b=0;
 for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
  const o=((y*4+dy)*N+x*4+dx)*3;r+=img[o];gg+=img[o+1];b+=img[o+2]}
 lum.push(.3*r/16+.59*gg/16+.11*b/16)}
const mean=lum.reduce((a,b)=>a+b)/lum.length;
const std=Math.sqrt(lum.reduce((a,b)=>a+(b-mean)**2,0)/lum.length);
console.log('final chunk down4 luminance std',std.toFixed(1),'mean',mean.toFixed(1),'stamp tiles',stampOps.length);
assert(std>18,'FINAL chunk rich, std '+std.toFixed(1));
console.log('v1131 ground trace ok');
