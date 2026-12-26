import fs from 'fs';import assert from 'assert';
const m=fs.readFileSync('assets/main.js','utf8'),a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),
idx=fs.readFileSync('index.html','utf8'),ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(fs.existsSync('assets/hero-gunner-brute-v1471.webp'),'v1471 sprite');
for(const s of [m,a]){assert(s.includes('hero-gunner-brute-v1471.webp?v=1471'),'exact sprite both paths');
 assert(s.includes('__heroBrute1471'),'shared image');assert(!s.includes('hero-gunner-brute-v1470.webp'),'old sprite gone')}
assert(m.includes('if(gunner&&row===1&&!brute1469)return false'),'main never old bare crop');
assert(a.includes('if(gunner1464cls&&rowM1464===1&&!brute1469use)return true'),'anim never old bare crop');
assert(m.includes("W<H?11:13")&&m.includes("scene==='in'?128:124"),'compact label above crown');
assert(m.includes('solidAt(px-34,py)'),'footprint body width');
assert(ci.includes('Math.abs(px-(L.exit[0]-82))<46'),'arch pillar solid');
assert(idx.includes('etranom-v1471')&&idx.includes('hero-gunner-brute-v1471.webp?v=1471'),'version+preload');
/* disposable collision proof: market solids/prop/arch with v1471 footprint probes */
const solids=[[.02,.13,.34,.42],[.66,.13,.98,.42],[.02,.48,.36,.80],[.64,.48,.98,.80],[.36,.50,.64,.76]];
const solid=(px,py)=>{if(py>1540&&(Math.abs(px-622)<46||Math.abs(px-786)<46))return true;
 const u=px/1408,v=py/1760;
 for(const r of solids)if(u>r[0]-.055&&u<r[2]+.055&&v>r[1]-.01&&v<r[3]+.055)return true;
 return ((px-430)/62)**2+((py-1510)/31)**2<1};
const foot=(px,py)=>[[0,0],[-34,0],[34,0],[0,-14],[0,14],[-26,-10],[26,-10],[-26,10],[26,10]]
 .some(([dx,dy])=>solid(px+dx,py+dy));
let y=1500;while(!foot(704,y-4))y-=4;assert(y>1408,'stops south of centre crate, feet on floor: '+y);
assert(foot(622,1600)&&!foot(704,1600),'arch pillar solid, exit lane open');
let py=1600;while(!foot(430,py-4))py-=4;assert(py>1540,'stops south of prop crate: '+py);
console.log('hero-item1-final-v1471 PASS crateY='+y+' propY='+py);
