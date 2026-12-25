import fs from 'node:fs';import assert from 'node:assert';
const src=fs.readFileSync(new URL('../assets/outside-city-v996.js',import.meta.url),'utf8');
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
// fence run executed from shipped source
const m=src.match(/function fenceRun996[\s\S]*?\n  }\n  function fenceCanvas996/);
assert(m,'fenceRun996 found');
const rects=[];
const g={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},stroke(){},
 fillRect(x,y,w,h){rects.push({x,y,w,h})}};
const fenceRun996=new Function('g','x0','y0','x1','y1',
 m[0].replace('function fenceRun996(g,x0,y0,x1,y1){','') .replace(/\n  }\n  function fenceCanvas996$/,''));
fenceRun996(g,0,0,0,500); // vertical side run
const posts=rects.filter(r=>r.h>=40);
assert(posts.length>=6,'side posts drawn '+posts.length);
assert(posts.every(r=>r.h<=48),'side post height <=48, got '+posts.map(r=>r.h));
const bases=[...new Set(posts.map(r=>r.y+r.h))].sort((a,b)=>a-b);
for(let i=1;i<bases.length;i++)
 assert(bases[i]-bases[i-1]>=60,'side post spacing >=60 (gap reads, no strip)');
rects.length=0;fenceRun996(g,0,0,800,0); // front run
assert(rects.some(r=>r.h===82),'front post full height 82');
// cobble continuity geometry in shipped restored pass
for(const s of ['cobblePath1147','rgba(122,96,58,.34)',
 'lane1144(r.x-70,r.x+DW+70','p.x-180','p.x+180',
 'cy-335,cy+335','gx-450,gx+450','+90;',
 'plazaPath1008(x,p.x,p.y,552,326)','x.globalAlpha=.40',
 'blit(.34,grownTop)','blit(.34,0)','|v1147|'])
 assert(src.includes(s),'missing '+s);
assert(!src.includes('x.rect(x0,y0,x1-x0,y1-y0);x.clip();\n      x.fillStyle=\'#9c8464\''),
 'rect cobble clip gone');
assert(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1147"'));
assert((idx.match(/\?v=1147/g)||[]).length===141,'141 assets v1147');
assert(!idx.includes('?v=1146'));
console.log('ALL PASS v1147 fence aspect + cobble continuity');
