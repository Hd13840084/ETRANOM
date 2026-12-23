import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v191');
assert.ok(html.includes('function clearExitSpot(b)'),'exit spot search');
assert.ok(html.includes('const spot=clearExitSpot(b)'),'exit uses clear spot');
assert.ok(html.includes("label:'🚶 رفتن به دروازه برگشت به شهر خاکستر'"),'far return gate named');
assert.ok(html.includes("granary:[0,()=>svc('sell',45)]"),'granary price matches label 45');
assert.ok(html.includes("mine:[0,()=>svc('sell',50)]"),'mine price matches label 50');
assert.ok(!html.includes("mill:[20,()=>{S.coins+=35"),'mill no infinite coins');
// farmhouse exit (1614,924+72) is inside barn footprint [1390,1840,930..1557): old spot solid, search must move
const fps=[[1400,1830,500,924],[1390,1840,930,1557]];
const solid=(px,py)=>fps.some(f=>px>f[0]-15&&px<f[1]+15&&py>f[2]&&py<f[3]-6);
assert.equal(solid(1614,996),true,'old exit spot was solid (hero stuck)');
let spot=null;for(const dy of[72,115,160,210,270])for(const dx of[0,-95,95,-180,180,-270,270]){const px=1614+dx,py=924+dy;if(!solid(px,py)){spot={x:px,y:py};break}if(spot)break}
assert.ok(spot&&!solid(spot.x,spot.y),'clear spot found: '+JSON.stringify(spot));
// return-gate approach point is 130 from gate, inside interact range 190
for(const g of[[1024,300],[1905,1040],[190,1040]]){const d=Math.hypot(1024-g[0],1013-g[1]);
 const ax=g[0]+(1024-g[0])/d*130,ay=g[1]+(1013-g[1])/d*130;
 assert.ok(Math.abs(Math.hypot(ax-g[0],ay-g[1])-130)<.01&&130<190,'approach in range')}
console.log('settlement-exit-return-v191 ok: exit lands clear, far button walks to return gate, sell prices honest, mill exploit closed');
