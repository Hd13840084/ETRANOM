import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1136"'),'meta v1136');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1136'"),'BUILD v1136');
assert.equal((idx.match(/\?v=1136/g)||[]).length,141,'all 141 assets v1136');
assert(!idx.includes('?v=1134'),'no stale asset version');
assert(out.includes('|v1136|'),'chunk suffix v1136');
// no tiled stamp / mirror anywhere in ground path
assert(!out.includes('grassStamp1130'),'stamp deleted');
assert(!out.includes('fx1134'),'mirror tiling deleted');
assert(out.includes('function meadow1135'),'world meadow');
assert(out.includes('function cellRng1135'),'world cell hash');
assert(out.includes('function roadFringe1135'),'road fringe');
assert(out.includes('roadFringe1135(g,d,vx0,vy0,vx1,vy1);'),
  'fringe baked in chunk');
assert(out.includes('g.globalAlpha=.17;'),'calm aligned overlay');
assert(out.includes("g.clip('evenodd')"),'road masked from overlay');
assert(out.includes('groundView1133={cv,qx,qy,cw,ch,key}'),
  'view cache kept');
const wrap=out.slice(out.indexOf('drawOutside=function(cam){',
  out.indexOf('prevDraw996')));
assert(wrap.indexOf('drawGroundView1133')<
  wrap.indexOf('entities996({'),'ground before entities');

const slice=(a,b)=>out.slice(out.indexOf(a),out.indexOf(b));
function makeCtx(canvas){const ops=canvas.ops;
 return{canvas,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',
 lineWidth:1,lineCap:'',gradients:0,_path:[],_stack:[],
 save(){this._stack.push(1)},restore(){this._stack.pop()},
 beginPath(){this._path=[]},closePath(){this._path.push(['z'])},
 ellipse(x,y,rx,ry){this._path.push(['ellipse',x,y,rx,ry])},
 moveTo(x,y){this._path.push(['m',x,y])},
 quadraticCurveTo(a,b,c,d){this._path.push(['q',a,b,c,d])},
 createLinearGradient(){this.gradients++;
   return{addColorStop(){}}},
 fillRect(x,y,w,h){ops.push({t:'rect',x,y,w,h,c:this.fillStyle,a:this.globalAlpha})},
 fill(){ops.push({t:'fill',path:[...this._path],c:this.fillStyle,a:this.globalAlpha})},
 stroke(){ops.push({t:'stroke',path:[...this._path],c:this.strokeStyle,a:this.globalAlpha,w:this.lineWidth})}};}
globalThis.document={createElement(){const c={width:0,height:0,ops:[]};
 c.getContext=()=>c._ctx||(c._ctx=makeCtx(c));return c}};
globalThis.window={};
globalThis.DW=4096;globalThis.CANAL_Y=2325;
globalThis.CENTERS=[480,1240,2000,2760,3520];
globalThis.rect996=()=>({x:8192,y:0,w:4096,h:4054});
globalThis.plaza996=()=>({x:10240,y:2000});
eval(slice('const GRASS_PAL1130','const patternCache996')+
 ';globalThis.__gg=grassGround1130;globalThis.__fr=roadFringe1135');

const N=1024,img=new Float32Array(N*N*3);
const hex=c=>typeof c==='string'&&c[0]==='#'?
 [1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null;
let overlayMode=false;
function blend(x,y,rgb,a){x=Math.round(x);y=Math.round(y);
 if(overlayMode&&x>=430&&x<600)return; // road mask evenodd
 if(x<0||y<0||x>=N||y>=N||!rgb)return;const o=(y*N+x)*3;
 for(let i=0;i<3;i++){let v=rgb[i];
  if(overlayMode){const b=img[o+i]/255,s2=rgb[i]/255;
   v=255*(b<.5?2*b*s2:1-2*(1-b)*(1-s2))}
  img[o+i]=img[o+i]*(1-a)+v*a;}}
function replay(ops,alphaMul){
 for(const op of ops){
  const rgb=op.c?hex(op.c):null;
  if(op.t==='rect'&&rgb){
   for(let y=Math.max(0,op.y|0);y<Math.min(N,op.y+op.h);y++)
    for(let x=Math.max(0,op.x|0);x<Math.min(N,op.x+op.w);x++)
     blend(x,y,rgb,op.a*alphaMul);
  }else if(op.t==='fill'&&rgb){
   if(op.path.some(p=>p[0]==='q')){
    // irregular blob polygon: sample curve, scanline fill
    const pts=[];let px=null,py=null;
    for(const p of op.path){
     if(p[0]==='m'){px=p[1];py=p[2];pts.push([px,py])}
     else if(p[0]==='q'){for(let t=1;t<=6;t++){const u=t/6;
       pts.push([(1-u)*(1-u)*px+2*(1-u)*u*p[1]+u*u*p[3],
                 (1-u)*(1-u)*py+2*(1-u)*u*p[2]+u*u*p[4]]);}
      px=p[3];py=p[4];}}
    if(pts.length>2){
     const ys=pts.map(p=>p[1]),y0=Math.max(0,Math.min(...ys)|0),
       y1=Math.min(N,Math.max(...ys)|0);
     for(let y=y0;y<y1;y++){const xs=[];
      for(let i=0;i<pts.length;i++){const a=pts[i],
        b=pts[(i+1)%pts.length];
       if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))
        xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]));}
      xs.sort((a,b)=>a-b);
      for(let i=0;i+1<xs.length;i+=2)
       for(let x=Math.max(0,xs[i]|0);x<Math.min(N,xs[i+1]);x++)
        blend(x,y,rgb,op.a*alphaMul);}}
    continue;
   }
   for(const p of op.path){
    if(p[0]!=='ellipse')continue;
    for(let y=Math.max(0,p[2]-p[4]|0);y<Math.min(N,p[2]+p[4]);y++)
     for(let x=Math.max(0,p[1]-p[3]|0);x<Math.min(N,p[1]+p[3]);x++){
      const dx=(x-p[1])/p[3],dy=(y-p[2])/p[4];
      if(dx*dx+dy*dy<=1)blend(x,y,rgb,op.a*alphaMul);
     }
   }
  }else if(op.t==='stroke'&&rgb){
   let px=null,py=null;
   for(const p of op.path){
    if(p[0]==='m'){px=p[1];py=p[2]}
    else if(p[0]==='q'){
     const qx=p[1],qy=p[2],ex=p[3],ey=p[4];
     for(let s=0;s<=12;s++){const u=s/12;
      const x=(1-u)*(1-u)*px+2*(1-u)*u*qx+u*u*ex;
      const y=(1-u)*(1-u)*py+2*(1-u)*u*qy+u*u*ey;
      const r=Math.max(1,Math.round((op.w||2)/2));
      for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)
       blend(x+dx,y+dy,rgb,op.a*alphaMul);
     }
     px=ex;py=ey;
    }
   }
  }
 }
}
// chunk order: meadow, then road over it; then masked overlay x4
const view=document.createElement();view.width=view.height=N;
const vg=view.getContext();
assert(__gg(vg,8,0,0,N,N),'world meadow drawn');
const meadowOps=[...view.ops];
replay(meadowOps,.94);
const roadCtx=document.createElement().getContext();
roadCtx.fillStyle='#9c8464';roadCtx.fillRect(430,0,170,N);
replay(roadCtx.canvas.ops,1);
overlayMode=true;
for(let i=0;i<4;i++)replay(meadowOps,.17);
overlayMode=false;
const lumAt=(x,y)=>{const o=(y*N+x)*3;
 return .3*img[o]+.59*img[o+1]+.11*img[o+2]};
const lum=[];
for(let y=0;y<N/4;y++)for(let x=0;x<100;x++){let s=0;
 for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++)
  s+=lumAt(x*4+dx,y*4+dy);
 lum.push(s/16)}
const mean=lum.reduce((a,b)=>a+b)/lum.length;
const std=Math.sqrt(lum.reduce((a,b)=>a+(b-mean)**2,0)/lum.length);
let roadRB=0,rn=0,meadowRB=0,mn=0;
for(let y=0;y<N;y+=4)for(let x=460;x<570;x+=4){
 const o=(y*N+x)*3;roadRB+=img[o]-img[o+2];rn++}
roadRB/=rn;
for(let y=0;y<N;y+=4)for(let x=20;x<380;x+=4){
 const o=(y*N+x)*3;meadowRB+=img[o]-img[o+2];mn++}
meadowRB/=mn;
console.log('meadow down4 std',std.toFixed(1),'mean',mean.toFixed(1),
 'roadRB',roadRB.toFixed(1),'meadowRB',meadowRB.toFixed(1));
assert(std>13,'meadow rich visible, std '+std.toFixed(1));
assert(roadRB-meadowRB>15,'road hue readable');
// cluster sparsity: blade strokes + calm gaps between clusters
const strokes=meadowOps.filter(o=>o.t==='stroke'&&
 o.path.some(p=>p[0]==='q'));
const cells=new Set();
for(const o of strokes){const m=o.path.find(p=>p[0]==='m');
 if(m&&m[1]>=0&&m[1]<N&&m[2]>=0&&m[2]<N)
  cells.add(Math.floor(m[1]/64)+','+Math.floor(m[2]/64));}
const cover=cells.size/256;
console.log('blade strokes',strokes.length,
 '64px cell coverage',cover.toFixed(2));
assert(strokes.length<900,'sparse clusters: '+strokes.length);
assert(cover<.78&&cover>.18,'calm gaps exist, cover '+cover);
// no repeat period: no blade duplicated at tile offsets
const pts=new Set(strokes.map(o=>{const m=o.path.find(p=>p[0]==='m');
 return m?Math.round(m[1]*10)+','+Math.round(m[2]*10):''}));
let dup=0;
for(const o of strokes){const m=o.path.find(p=>p[0]==='m');if(!m)continue;
 for(const [dx,dy] of[[768,0],[0,768],[512,0],[0,512]])
  if(pts.has(Math.round((m[1]+dx)*10)+','+
     Math.round((m[2]+dy)*10)))dup++;}
console.log('tile-offset duplicate blades',dup);
assert(dup===0,'no tiling repeat');
// no seam at former tile/chunk borders
let seam=0,inner=0,sn=0;
for(let y=8;y<N;y+=4){seam+=Math.abs(lumAt(767,y)-lumAt(768,y));
 inner+=Math.abs(lumAt(400,y)-lumAt(401,y));sn++;}
seam/=sn;inner/=sn;
console.log('border diff',seam.toFixed(2),'inner diff',inner.toFixed(2));
assert(seam<inner*2+1,'no border seam');
// irregular blobs: patch fills are polygons, radius jitter high, no ellipse rings in patch layer
const blobs=meadowOps.filter(o=>o.t==='fill'&&o.path.some(p=>p[0]==='q'));
const ell=meadowOps.filter(o=>o.t==='fill'&&o.path.some(p=>p[0]==='ellipse'));
console.log('blob fills',blobs.length,'small ellipse fills',ell.length);
assert(blobs.length>30,'irregular blob patches drawn');
assert(!out.includes('softPatch1135')&&!out.includes('ring=[['),'ellipse ring patches deleted');
assert(out.includes('function blobPatch1136'),'blob patch fn');
let jit=0,jn=0;
for(const o of blobs.slice(0,40)){const qs=o.path.filter(p=>p[0]==='q');
 const cx=qs.reduce((a,p)=>a+p[1],0)/qs.length,cy=qs.reduce((a,p)=>a+p[2],0)/qs.length;
 const rs=qs.map(p=>Math.hypot(p[1]-cx,p[2]-cy));
 const mn2=Math.min(...rs),mx2=Math.max(...rs);
 if(mx2>20){jit+=mx2/Math.max(1,mn2);jn++;}}
console.log('blob radius jitter ratio',(jit/jn).toFixed(2));
assert(jit/jn>1.35,'vertices irregular, not oval');
// fringe: gradient bands + edge tufts + plaza ring
const fv=document.createElement();fv.width=fv.height=N;
const fg=fv.getContext();
__fr(fg,8,8192,0,12288,4054);
const tufts=fv.ops.filter(o=>o.t==='stroke'&&
 o.path.some(p=>p[0]==='q')).length;
const rings=fv.ops.filter(o=>o.t==='stroke'&&
 o.path.some(p=>p[0]==='ellipse')).length;
console.log('fringe gradients',fg.gradients,'tufts',tufts,'rings',rings);
assert(fg.gradients>=10,'dirt fringe gradient bands');
assert(tufts>40,'sparse edge tufts');
assert(rings===3,'plaza dirt ring feather');
console.log('v1136 world-space meadow ok');
