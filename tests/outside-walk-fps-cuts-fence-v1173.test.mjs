import fs from 'node:fs';import assert from 'node:assert';
const src=fs.readFileSync(new URL('../assets/outside-city-v996.js',import.meta.url),'utf8');
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
// restored network: world tiles, walking builds only new tiles
const i=src.indexOf('const restoredTiles1173=new Map();');
const j=src.indexOf("if(typeof drawOutside==='function')",i);
assert(i>0&&j>i,'tile cache present');
let builds=0,blits=0;
const fakeCtx=()=>({setTransform(){},save(){},restore(){},
 drawImage(){blits++}});
const document={createElement:()=>({width:0,height:0,getContext:fakeCtx})};
let x=fakeCtx();
const fn=new Function('document','texture996','pieceSmoothing1120',
 'drawRestored1144','x',src.slice(i,j)+
 ';return drawRestoredCached1149;');
const draw=fn(document,()=>({}),()=>'high',()=>{builds++},x);
// first frame 1600x1200 view: visible tiles only, complete
draw(0,0,1600,1200);
const first=builds;assert(first>=4&&first<=6,'first frame tiles '+first);
// 120 walk frames east 8px: only new column tiles build
for(let f=1;f<=120;f++)draw(f*8,0,1600+f*8,1200);
assert(builds-first<=4,'walk builds only new tiles, got '+(builds-first));
assert(blits>120,'blit every frame');
// stable chunk key, no mixed-scale ground, no variant thrash
for(const s of ["sig:'|v1173|'","return 1; /* v1173",
 'const low1047=false','setTimeout(run,40)',
 'Math.floor(ex0/1024)*1024-1024',
 "const key='v1173'+name",'vert1147?[34,17]',
 'g.lineWidth=5','postH1147=vert1147?44:82',
 'Math.abs(hero.x-cx)<w*.40'])
 assert(src.includes(s),'missing '+s);
assert(!src.includes("sig1034='|v1160|'"),'old suffix gone');
assert(!src.includes('perfScale<.38?.5:1'),'half ground gone');
// fence side rails narrow: execute fenceRun996, measure strokes
const fi=src.indexOf('function fenceRun996');
const fj=src.indexOf('function fenceCanvas996',fi);
const widths=[];
const g={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},
 stroke(){widths.push(this.lineWidth)},fill(){},fillRect(){},
 closePath(){},lineCap:'',strokeStyle:'',fillStyle:'',lineWidth:0};
const fence=new Function(src.slice(fi,fj)+';return fenceRun996;')();
fence(g,0,0,0,400); // side run
assert(Math.max(...widths)<=5,'side rail width '+Math.max(...widths));
widths.length=0;fence(g,0,0,400,0); // front run keeps width
assert(Math.max(...widths)===11,'front rail width kept');
assert(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1173"'));
assert(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1173'"));
assert((idx.match(/\?v=1173/g)||[]).length===142,'all 142 assets');
console.log('ALL PASS v1173 walk FPS tiles/cuts/fence first='+first+' walkBuilds='+(builds-first));
