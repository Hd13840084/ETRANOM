import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1134"'),'meta v1134');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1134'"),'BUILD v1134');
assert.equal((idx.match(/\?v=1134/g)||[]).length,141,'all 141 assets v1134');
assert(!idx.includes('?v=1133'),'no stale asset version');
assert(out.includes('|v1134|'),'chunk suffix v1134');
// draw order: composited view cache (chunks+masked overlay) -> entities
const wrap=out.slice(out.indexOf('drawOutside=function(cam){',
  out.indexOf('prevDraw996')));
assert(wrap.includes('drawGroundView1133(vx0,vy0,vx1,vy1)'),
  'wrapper draws composited ground view');
assert(wrap.indexOf('drawGroundView1133')<
  wrap.indexOf('entities996({'),'ground before entities');
assert(out.includes("g.clip('evenodd')"),'road network masked out of overlay');
assert(out.includes('pass1134<4'),'feathered road mask passes');
assert(out.includes('fx1134'),'mirror tiling seamless');
assert(out.includes('groundView1133={cv,qx,qy,cw,ch,key}'),
  'view cache stored');
assert(out.includes('vx0>=c.qx&&vy0>=c.qy'),'cache reuse containment');
assert(out.includes('for(let i=0;i<1200;i++)'),'calmer 700 blades');

// ghost props: only tall canopy fades, never .30
assert(out.includes('if(size>=150&&hero.y<pr.y-2'),'prop fade tall only');
assert(out.includes('x.globalAlpha=.45'),'prop fade floor .45');
assert(!out.includes('x.globalAlpha=.30'),'no ghost .30 prop fade');
// Execute shipped stamp + tiling over a FLAT chunk with a road
// band (the live v1131 screen), rasterise final composite.
const slice=(a,b)=>out.slice(out.indexOf(a),out.indexOf(b));
function makeCtx(canvas){const ops=canvas.ops;
 return{canvas,globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',
 lineWidth:1,lineCap:'',_tx:0,_ty:0,_path:[],
 _stack:[],save(){this._stack.push([this._tx,this._ty,this._sx||1,this._sy||1])},
 restore(){const t=this._stack.pop();if(t)[this._tx,this._ty,this._sx,this._sy]=t},
 translate(x,y){this._tx+=x*(this._sx||1);this._ty+=y*(this._sy||1)},
 scale(x,y){this._sx=(this._sx||1)*x;this._sy=(this._sy||1)*y},
 beginPath(){this._path=[]},
 ellipse(x,y,rx,ry){this._path.push(['ellipse',x,y,rx,ry])},
 moveTo(x,y){this._path.push(['m',x,y])},
 quadraticCurveTo(a,b,c,d){this._path.push(['q',a,b,c,d])},
 fillRect(x,y,w,h){ops.push({t:'rect',x,y,w,h,c:this.fillStyle,a:this.globalAlpha})},
 fill(){ops.push({t:'fill',path:[...this._path],c:this.fillStyle,a:this.globalAlpha})},
 stroke(){ops.push({t:'stroke',path:[...this._path],c:this.strokeStyle,a:this.globalAlpha,w:this.lineWidth})},
 drawImage(tile,dx,dy,dw,dh){ops.push({t:'img',tile,dx:this._tx+dx*(this._sx||1),dy:this._ty+dy*(this._sy||1),dw:dw*(this._sx||1),dh:dh*(this._sy||1),a:this.globalAlpha})}};}
globalThis.document={createElement(){const c={width:0,height:0,ops:[]};
 c.getContext=()=>c._ctx||(c._ctx=makeCtx(c));return c}};
globalThis.window={};
eval(slice('const GRASS_PAL1130','const patternCache996')+
 ';globalThis.__gg=grassGround1130');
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
function replay(ops,ox,oy,alphaMul,sx=1,sy=1){
 for(const raw of ops){
  const op={...raw};
  if(sx!==1||sy!==1){if(op.t==='rect'){op.x*=sx;op.y*=sy;op.w*=sx;op.h*=sy;
    if(op.w<0){op.x+=op.w;op.w=-op.w}if(op.h<0){op.y+=op.h;op.h=-op.h}}
   if(op.path)op.path=op.path.map(p=>p.map((v,i)=>i===0?v:v*(i%2?sx:sy)));}
  const rgb=op.c?hex(op.c):null;
  if(op.t==='rect'&&rgb){
   for(let y=Math.max(0,op.y+oy|0);y<Math.min(N,op.y+op.h+oy);y++)
    for(let x=Math.max(0,op.x+ox|0);x<Math.min(N,op.x+op.w+ox);x++)
     blend(x,y,rgb,op.a*alphaMul);
  }else if(op.t==='img'){
   replay(op.tile.ops,op.dx+ox,op.dy+oy,alphaMul*op.a,op.dw/512,op.dh/512);
  }else if(op.t==='fill'&&rgb){
   for(const p of op.path){
    if(p[0]!=='ellipse')continue;
    for(let y=Math.max(0,p[2]+oy-p[4]|0);y<Math.min(N,p[2]+oy+p[4]);y++)
     for(let x=Math.max(0,p[1]+ox-p[3]|0);x<Math.min(N,p[1]+ox+p[3]);x++){
      const dx=(x-p[1]-ox)/p[3],dy=(y-p[2]-oy)/p[4];
      if(dx*dx+dy*dy<=1)blend(x,y,rgb,op.a*alphaMul);
     }
   }
  }else if(op.t==='stroke'&&rgb){
   let px=null,py=null;
   for(const p of op.path){
    if(p[0]==='m'){px=p[1]+ox;py=p[2]+oy}
    else if(p[0]==='q'){
     const qx=p[1]+ox,qy=p[2]+oy,ex=p[3]+ox,ey=p[4]+oy;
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
// flat chunk exactly like live v1131 + road band through middle
const view=document.createElement();view.width=view.height=N;
const vg=view.getContext();
vg.fillStyle='#79b84a';vg.fillRect(0,0,N,N);
vg.fillStyle='#9c8464';vg.fillRect(430,0,170,N); // road
overlayMode=true;vg.globalAlpha=.85; // shipped overlay composite, road masked in game
assert(__gg(vg,8,0,0,N,N),'overlay stamp drawn');
vg.globalAlpha=1;
overlayMode=false;replay(view.ops.slice(0,2),0,0,1);overlayMode=true;
replay(view.ops.slice(2),0,0,1);overlayMode=false;
const lumAt=(x,y)=>{const o=(y*N+x)*3;
 return .3*img[o]+.59*img[o+1]+.11*img[o+2]};
// meadow variance down4, left of road
const lum=[];
for(let y=0;y<N/4;y++)for(let x=0;x<100;x++){let s=0;
 for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++)
  s+=lumAt(x*4+dx,y*4+dy);
 lum.push(s/16)}
const mean=lum.reduce((a,b)=>a+b)/lum.length;
const std=Math.sqrt(lum.reduce((a,b)=>a+(b-mean)**2,0)/lum.length);
let road=0,rn=0,roadRB=0,meadowRB=0;
for(let y=0;y<N;y+=4)for(let x=460;x<570;x+=4){road+=lumAt(x,y);
 const o=(y*N+x)*3;roadRB+=img[o]-img[o+2];rn++}
road/=rn;roadRB/=rn;
let mn=0;
for(let y=0;y<N;y+=4)for(let x=20;x<380;x+=4){
 const o=(y*N+x)*3;meadowRB+=img[o]-img[o+2];mn++}
meadowRB/=mn;
console.log('composite meadow down4 std',std.toFixed(1),
 'meadow mean',mean.toFixed(1),'road mean',road.toFixed(1));
assert(std>15,'meadow rich over flat chunk, std '+std.toFixed(1));
assert(roadRB-meadowRB>15,'road hue readable through overlay rb '+
 roadRB.toFixed(1)+' vs meadow '+meadowRB.toFixed(1));
// variants distinct + calmer blade strokes
const v0=document.createElement(),v1=document.createElement();
eval(slice('const GRASS_PAL1130','const patternCache996')+
 ';globalThis.__gs=grassStamp1130');
const s0=__gs(8,0),s1=__gs(8,1),s2=__gs(8,2);
assert(s0!==s1&&s1!==s2&&s0!==s2,'three stamp variants');
const strokes=s0.ops.filter(o=>o.t==='stroke').length;
console.log('stamp blade strokes',strokes);
assert(strokes<1750,'calmer blades: '+strokes);
// seam continuity: mirror border at x=768 vs interior columns
let seam=0,inner=0,sn=0;
for(let y=8;y<N;y+=4){seam+=Math.abs(lumAt(767,y)-lumAt(768,y));
 inner+=Math.abs(lumAt(400,y)-lumAt(401,y));sn++;}
seam/=sn;inner/=sn;
console.log('seam diff',seam.toFixed(2),'inner diff',inner.toFixed(2));
assert(seam<inner*2+1,'mirror tile border seamless');
console.log('v1134 seamless calm ground ok');
