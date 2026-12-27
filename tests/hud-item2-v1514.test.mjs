import fs from 'node:fs';import assert from 'node:assert';
// v1515 item2 live v1513 faults: badge wrapped a 3rd line over the orbs,
// skill arc uneven with small buttons interleaved, potion/food square dark
// tiles, cluster low contrast, place/online pills thin, camera pinned at
// interior edge (hero at 1/3 width).
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1515'"),'build v1515');
const head=index.slice(0,index.indexOf('</head>'));
const css=(head.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
assert(css.includes('v1515 item2 live-fault fix'),'v1515 layer');
// badge: two exact lines, never wraps over orbs; width fits line 2
assert(css.includes('white-space:pre!important'),'badge nowrap');
for(const t of ['--badgeW:min(198px,49svw)','--badgeW:min(214px,34svw)','--badgeW:min(254px,36svw)',
 '--orbTop:56px','--orbTop:53px','--orbTop:58px'])
 assert(css.includes(t),'css '+t);
// badge height = 2 lines*1.45*font + padding 6 + top 8 < orbTop, every mode
for(const[font,orbTop]of[[9.5,56],[10,53],[13,58]])
 assert(8+2*1.45*font+6<orbTop,`badge bottom ${8+2*1.45*font+6} above orbs ${orbTop}`);
// readable pills
assert(css.includes('font-size:11.5px!important;line-height:20px!important;padding:2px 8px!important'),'pill readable');
// exact symmetric arc: skills radius 2.05u at 180/150/120/90 deg around
// attack centre, small radius 3.05u at 180/157.5/135/112.5/90
const slot={};
for(const m of css.matchAll(/\.rtSkill\[data-slot="(\w+)"\]\{left:calc\(var\(--hudU\)\*([\d.]+)\)!important;top:calc\(var\(--hudU\)\*([\d.]+)\)!important;bottom:auto!important;width:calc\(var\(--hudU\)\*([\d.]+)\)/g))
 slot[m[1]]={cx:+m[2]+ +m[4]/2,cy:+m[3]+ +m[4]/2,w:+m[4]};
const A=slot.manual;
const polar=(s)=>{const dx=s.cx-A.cx,dy=s.cy-A.cy;
 return{r:Math.hypot(dx,dy),deg:Math.atan2(-dy,-dx)*180/Math.PI}};
for(const[k,deg]of[['Q',0],['W',30],['E',60],['R',90]]){
 const p=polar(slot[k]);
 assert(Math.abs(p.r-2.05)<.01,`${k} arc radius ${p.r}`);
 assert(Math.abs(p.deg-deg)<1,`${k} arc angle ${p.deg}!=${deg}`);}
for(const[k,deg]of[['auto',0],['roll',22.5],['mount',45],['food',67.5],['potion',90]]){
 const p=polar(slot[k]);
 assert(Math.abs(p.r-3.05)<.01,`${k} outer radius ${p.r}`);
 assert(Math.abs(p.deg-deg)<1,`${k} outer angle ${p.deg}!=${deg}`);}
// circles never overlap (bounding corners may, clip-path makes touch circular)
const ks=Object.keys(slot);
for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){
 const a=slot[ks[i]],b=slot[ks[j]];
 assert(Math.hypot(a.cx-b.cx,a.cy-b.cy)>=(a.w+b.w)/2-.01,
  `circles ${ks[i]}/${ks[j]} disjoint`);}
assert(css.includes('clip-path:circle(50%)!important'),'circular touch');
// potion/food round inset artwork, not square tile; contrast rim/filter
assert(css.includes('[data-slot="potion"] .atlasIcon')&&css.includes('inset:13%!important'),'potion round inset');
assert(css.includes('border:2px solid #e8c766!important'),'gold rim');
assert(css.includes('brightness(1.18)'),'icon contrast');
// feed top-centre in landscape, no act overlap
assert(css.includes('--feedLeft:50%;--feedT:translateX(-50%)'),'feed centre landscape');
// camera interior overscroll centres hero near walls
assert(main.includes("const pad=scene==='in'?110:36;"),'interior camera pad');
console.log('hud-item2-v1515 PASS badge/orbs, exact arc, round consumables, camera centre');
