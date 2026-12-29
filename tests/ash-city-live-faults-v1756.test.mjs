import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'ok ':'FAIL ')+m)};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
ok(main.includes("BUILD='2026-12-29-etranom-v1756'"),'badge BUILD v1756 not v1732');
ok(idx.includes('2026-12-29-etranom-v1756')&&idx.includes('preload-manifest-v1756.json'),'index v1756');
ok(sw.includes("CACHE='etranom-assets-v1756'"),'sw cache v1756');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1756.json','utf8'));
ok(man.version==='v1756'&&man.count===man.files.length,'manifest v1756 '+man.count);
ok(!nat.includes('[43, 40, 40, 1880, 1400, 1370]'),'whole-map depth band removed');
ok(!nat.includes('drawImage(drawCity._cache,0,_sy,3'),'no edge stretch strip');
ok(nat.includes('Math.abs(px-d.c)<d.hw*taper'),'building collision aligned visible body');
ok(main.includes('fs*1.62'),'label sprite not clipped');
const BLD={guild:[440,416,472,168],pvp:[728,272,736,136],ench:[1168,376,1160,80],temple:[1544,304,1540,152],clinic:[1612,480,1548,100],guard:[1252,896,1248,60],market:[1168,1216,1160,144],stable:[612,992,640,124],inn:[944,720,912,112],alch:[432,864,460,64],smith:[280,760,320,88]};
const GATE=[[140,288],[428,1120],[1328,1232],[1688,284]];
const WALL=[[140,288],[220,200],[360,140],[560,95],[800,70],[1040,75],[1240,110],[1500,120],[1720,180],[1820,300],[1860,500],[1840,750],[1800,1000],[1720,1180],[1500,1280],[1328,1232],[1100,1330],[800,1340],[560,1280],[428,1120],[300,1020],[180,850],[90,650],[70,450],[140,288]];
const RIVER=[[1580,0],[1540,120],[1480,240],[1450,360],[1470,480],[1500,600],[1480,720],[1520,840],[1580,960],[1620,1080]];
function seg(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
function solid(px,py){
 if(!GATE.some(g=>Math.hypot(px-g[0],py-g[1])<96)){let d=1e9;for(let i=0;i<WALL.length-1;i++)d=Math.min(d,seg(px,py,WALL[i],WALL[i+1]));if(d<18)return true}
 if(px<14||px>1906||py<14||py>1426)return true;
 for(const id in BLD){const[c,base,door,hw]=BLD[id];
  if(py>base-62&&py<base+3&&Math.abs(px-c)<hw+8){
   if(py>base-52&&Math.abs(px-door)<38)continue;
   const taper=.78+.22*Math.max(0,Math.min(1,(py-(base-62))/65));
   if(Math.abs(px-c)<hw*taper)return true}}
 if(((px-520)/74)**2+((py-552)/44)**2<1)return true;
 const bridge=((px-1472)/138)**2+((py-588)/70)**2<1||((px-1496)/138)**2+((py-832)/70)**2<1;
 if(!bridge&&px>1380&&px<1720&&py>0&&py<1150)for(let i=0;i<RIVER.length-1;i++)if(seg(px,py,RIVER[i],RIVER[i+1])<15)return true;
 return false}
for(const id in BLD){const[c,base,door,hw]=BLD[id];
 ok(solid(c-hw*.55,base-58)&&!solid(door,base-20)&&!solid(c,base+35),id+' body solid, door+front open');
 ok(!solid(c+hw+35,base+35),id+' beside passable no invisible wall')}
ok(solid(520,552)&&!solid(520,640),'fountain basin solid ring open');
ok(solid(1480,720)&&!solid(1472,588),'river solid bridge open');
for(const g of GATE)ok(!solid(g[0],g[1]),'gate open '+g);
ok(solid(960,72),'north wall solid');
// BFS centre to doors/gates/fountain ring
function reach(tx,ty){const step=16,seen=new Set(['60,43']),q=[[960,688]];
 while(q.length){const[x,y]=q.shift();if(Math.hypot(x-tx,y-ty)<42)return true;
  for(const[dx,dy]of[[step,0],[-step,0],[0,step],[0,-step]]){const nx=x+dx,ny=y+dy,k=(nx/step|0)+','+(ny/step|0);
   if(seen.has(k)||nx<0||ny<0||nx>1920||ny>1440||solid(nx,ny))continue;seen.add(k);q.push([nx,ny])}}return false}
for(const id in BLD){const[c,base,door]=BLD[id];ok(reach(door,base+35),id+' door reachable')}
for(const g of GATE)ok(reach(g[0],g[1]),'gate reachable '+g);
ok(reach(520,640),'fountain ring reachable');
console.log(`${pass}/${pass+fail}`);process.exit(fail?1:0);
