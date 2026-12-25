import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
assert(idx.includes('content="2026-12-24-outside-reset-clash-v1130"'),'meta v1130');
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1130'"),'BUILD v1130');
assert.equal((idx.match(/\?v=1130/g)||[]).length,141,'all 141 assets v1130');
assert(!idx.includes('?v=1129'),'no stale asset version');
assert(out.includes('|v1130|'),'chunk suffix v1130');
assert(out.includes('grassGround1130(g,d,ix0,iy0,ix1,iy1)'),'stamp primary surface');
assert(out.includes('g.globalAlpha=.28;'),'texture identity overlay only');
assert(!out.includes('grassFallback1129'),'old faint fallback gone');
// Rasterise the shipped stamp builder with a recording fake canvas,
// then measure luminance variance after 4x downscale (phone zoom x
// perfScale smoothing). v1129 stamp/texture measured ~9-10 = flat.
const start=out.indexOf('const GRASS_PAL1130');
const end=out.indexOf('const patternCache996');
const src=out.slice(start,end);
const ops=[];
const ctx={globalAlpha:1,fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'',
  _path:null,
  fillRect(x,y,w,h){ops.push({t:'rect',x,y,w,h,c:this.fillStyle,a:this.globalAlpha})},
  beginPath(){this._path=[]},
  ellipse(x,y,rx,ry){this._path.push({t:'ellipse',x,y,rx,ry})},
  moveTo(x,y){this._path.push({t:'move',x,y})},
  quadraticCurveTo(cx,cy,x,y){this._path.push({t:'quad',cx,cy,x,y})},
  fill(){for(const p of this._path)ops.push({...p,c:this.fillStyle,a:this.globalAlpha})},
  stroke(){ops.push({t:'stroke',path:this._path,c:this.strokeStyle,a:this.globalAlpha,w:this.lineWidth})}};
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
const fillTex996=()=>true;
const grassStamp1130=eval(src+';grassStamp1130');
grassStamp1130(8);
assert(ops.length>3000,'stamp ops recorded '+ops.length);
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const N=512,img=new Float32Array(N*N*3);
const blend=(x,y,c,a)=>{if(x<0||y<0||x>=N||y>=N)return;
  const o=(y*N+x)*3,rgb=hex(c);
  for(let i=0;i<3;i++)img[o+i]=img[o+i]*(1-a)+rgb[i]*a};
for(const op of ops){
  if(op.t==='rect'){for(let y=0;y<N;y++)for(let x=0;x<N;x++)blend(x,y,op.c,op.a)}
  else if(op.t==='ellipse'){
    const x0=Math.max(0,Math.floor(op.x-op.rx)),x1=Math.min(N-1,Math.ceil(op.x+op.rx));
    const y0=Math.max(0,Math.floor(op.y-op.ry)),y1=Math.min(N-1,Math.ceil(op.y+op.ry));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const dx=(x-op.x)/op.rx,dy=(y-op.y)/op.ry;
      if(dx*dx+dy*dy<=1)blend(x,y,op.c,op.a)}}
  else if(op.t==='stroke'){
    let px=null,py=null;
    for(const p of op.path){
      if(p.t==='move'){px=p.x;py=p.y}
      else if(p.t==='quad'){
        const steps=16;
        for(let s=0;s<=steps;s++){const u=s/steps;
          const x=(1-u)*(1-u)*px+2*(1-u)*u*p.cx+u*u*p.x;
          const y=(1-u)*(1-u)*py+2*(1-u)*u*p.cy+u*u*p.y;
          const r=Math.max(1,Math.round(op.w/2));
          for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)
            blend(Math.round(x)+dx,Math.round(y)+dy,op.c,op.a)}
        px=p.x;py=p.y}}}}
// 4x downscale luminance std
const M=N/4,lum=[];
for(let y=0;y<M;y++)for(let x=0;x<M;x++){
  let r=0,g=0,b=0;
  for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
    const o=((y*4+dy)*N+x*4+dx)*3;r+=img[o];g+=img[o+1];b+=img[o+2]}
  lum.push(.3*r/16+.59*g/16+.11*b/16)}
const mean=lum.reduce((a,b)=>a+b)/lum.length;
const std=Math.sqrt(lum.reduce((a,b)=>a+(b-mean)**2,0)/lum.length);
console.log('stamp1130 down4 luminance std',std.toFixed(1),'mean',mean.toFixed(1));
assert(std>18,'ground variance visible at phone scale, std '+std.toFixed(1));
console.log('v1130 ground visible ok');
