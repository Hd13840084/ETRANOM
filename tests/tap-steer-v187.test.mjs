import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v187');
assert.ok(html.includes('v187 obstacle ahead: steer around it'),'steering present');
assert.ok(html.includes('hero.stuckT'),'stuck grace present');
// simulate the exact steering rule against hub solids: camp circle + gate circles + border
const GATES=[[430,500],[1618,500],[360,1080],[1688,1080],[1024,320]];
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const solidAt=(x,y)=>x<110||x>1938||y<110||y>1917||dist(x,y,1024,1013)<125||GATES.some(g=>dist(x,y,g[0],g[1])<62)||dist(x,y,1024,1780)<62;
function walk(sx,sy,tx,ty){let x=sx,y=sy;for(let step=0;step<4000;step++){const d=dist(x,y,tx,ty);if(d<=24)return{ok:true,step,x,y};
 let dx=(tx-x)/d,dy=(ty-y)/d;
 if(solidAt(x+dx*78,y+dy*78)){let best=null,bs=1e18;
  for(const a of[.6,-.6,1.15,-1.15,1.7,-1.7]){const c=Math.cos(a),sn=Math.sin(a),rx=dx*c-dy*sn,ry=dx*sn+dy*c;
   if(solidAt(x+rx*78,y+ry*78))continue;
   const score=dist(x+rx*78,y+ry*78,tx,ty)+Math.abs(a)*40;
   if(score<bs){bs=score;best=[rx,ry]}}
  if(best){dx=best[0];dy=best[1]}}
 const nx=x+dx*6,ny=y+dy*6; if(!solidAt(nx,y))x=nx; if(!solidAt(x,ny))y=ny;}
 return{ok:false,x,y}}
// head-on through camp centre (old code stuck here), spawn->zone1 gate, spawn->zone5 gate, spawn->zone3 gate
for(const [sx,sy,tx,ty,name] of [[1024,1400,1024,650,'head-on camp'],[1024,1520,430,640,'zone1 gate approach'],[1024,1520,1024,460,'zone5 gate approach'],[1024,1520,360,1220,'zone3 gate approach'],[1024,1520,1618,640,'zone2 gate approach']]){
 const r=walk(sx,sy,tx,ty);assert.ok(r.ok,name+' reached in '+r.step+' steps at '+Math.round(r.x)+','+Math.round(r.y));}
console.log('tap-steer-v187 ok: tap-to-move rounds camp/gates, all gate approaches reachable');
