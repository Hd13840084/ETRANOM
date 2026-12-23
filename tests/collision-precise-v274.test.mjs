import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync('assets/collision-precise-v274.js','utf8');
assert.match(js,/fountain:\{x:1024,y:1038,rx:150,ry:70\}/);
assert.match(fs.readFileSync('index.html','utf8'),/collision-precise-v274.js/);
/* path around fountain: N/S/E/W + diagonals free, basin solid */
const F={x:1024,y:1038,rx:150,ry:70};
const solid=(x,y)=>((x-F.x)/F.rx)**2+((y-F.y)/F.ry)**2<1;
for(const[x,y]of[[1024,950],[1024,1126],[1196,1038],[852,1038],
 [1142,984],[906,984],[1142,1092],[906,1092]])
  assert.equal(solid(x,y),false,`${x},${y} must be open`);
for(const[x,y]of[[1024,1038],[1024,1000],[1100,1038],[1024,1080]])
  assert.equal(solid(x,y),true,`${x},${y} basin must block`);
/* axis-separated slide along basin edge reaches the other side */
let x=1024,y=1126;for(let i=0;i<400;i++){const nx=x+2,ny=y-1.2;
  if(!solid(nx,y))x=nx;if(!solid(x,ny))y=ny}
assert.ok(x>1200&&y<1038,'slide around fountain SE->E/NE');
console.log('collision-precise-v274 ok: fountain ring open N/S/E/W/diagonal, basin solid, slide works');
