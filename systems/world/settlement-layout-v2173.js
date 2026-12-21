// ETRANOM V2173 — ordered settlement street grid, linked footpaths and central fountain plaza.
// Rendering-only geometry: roads and plaza surfaces remain walkable and do not create colliders.
export const ETRANOM_SETTLEMENT_LAYOUT_V2173 = Object.freeze({
  version: 2173,
  projection: 'orthographic-three-quarter',
  settlements: Object.freeze({ city: 'Ash City', grain: 'Grainfield', rootwood: 'Rootwood', ironhollow: 'Ironhollow' }),
  roads: Object.freeze([
    // Capital: continuous primary streets arranged on a clean rectangular grid.
    { id:'city-north-street', zone:'city', width:84, points:[[820,700],[2380,700]] },
    { id:'city-mid-west', zone:'city', width:80, points:[[820,960],[1310,960]] },
    { id:'city-mid-east', zone:'city', width:80, points:[[1690,960],[2380,960]] },
    { id:'city-south-street', zone:'city', width:84, points:[[820,1250],[2380,1250]] },
    { id:'city-market-lane', zone:'city', width:76, points:[[820,1530],[2380,1530]] },
    { id:'city-west-avenue', zone:'city', width:80, points:[[850,520],[850,1600]] },
    { id:'city-west-inner-lane', zone:'city', width:72, points:[[1230,520],[1230,1600]] },
    { id:'city-east-inner-lane', zone:'city', width:72, points:[[1800,520],[1800,1600]] },
    { id:'city-east-avenue', zone:'city', width:80, points:[[2220,520],[2220,1600]] },
    // Four clear approaches to the fountain square.
    { id:'plaza-north-approach', zone:'city', width:104, points:[[1500,500],[1500,855]] },
    { id:'plaza-south-approach', zone:'city', width:104, points:[[1500,1245],[1500,1640]] },
    { id:'plaza-west-approach', zone:'city', width:104, points:[[820,1050],[1300,1050]] },
    { id:'plaza-east-approach', zone:'city', width:104, points:[[1700,1050],[2380,1050]] },
    // Grain village: short connected lanes around the mill, bakery, farmhouse and fields.
    { id:'grain-main-lane', zone:'grain', width:72, points:[[220,735],[820,735]] },
    { id:'grain-south-lane', zone:'grain', width:64, points:[[260,930],[760,930]] },
    { id:'grain-west-path', zone:'grain', width:56, points:[[300,520],[300,1040]] },
    { id:'grain-east-path', zone:'grain', width:56, points:[[735,520],[735,1060]] },
    { id:'grain-cross-path', zone:'grain', width:56, points:[[500,520],[500,1080]] },
    // Rootwood village: straight woodland tracks and cross-streets.
    { id:'rootwood-north-lane', zone:'rootwood', width:68, points:[[2200,690],[2810,690]] },
    { id:'rootwood-main-lane', zone:'rootwood', width:72, points:[[2200,900],[2810,900]] },
    { id:'rootwood-south-lane', zone:'rootwood', width:64, points:[[2200,1120],[2810,1120]] },
    { id:'rootwood-west-path', zone:'rootwood', width:56, points:[[2290,590],[2290,1200]] },
    { id:'rootwood-center-path', zone:'rootwood', width:56, points:[[2500,590],[2500,1200]] },
    { id:'rootwood-east-path', zone:'rootwood', width:56, points:[[2720,590],[2720,1200]] },
    // Ironhollow: work-yard roads aligned to the mining and smithing quarter.
    { id:'iron-north-lane', zone:'ironhollow', width:72, points:[[1500,1960],[2340,1960]] },
    { id:'iron-main-lane', zone:'ironhollow', width:76, points:[[1500,2160],[2340,2160]] },
    { id:'iron-south-lane', zone:'ironhollow', width:64, points:[[1500,2370],[2340,2370]] },
    { id:'iron-west-path', zone:'ironhollow', width:56, points:[[1600,1900],[1600,2430]] },
    { id:'iron-center-path', zone:'ironhollow', width:56, points:[[1900,1900],[1900,2430]] },
    { id:'iron-east-path', zone:'ironhollow', width:56, points:[[2200,1900],[2200,2430]] }
  ]),
  plaza: Object.freeze({ x:1500, y:1050, gardenRadius:178, stoneRadius:145, waterRadius:48 })
});

function path(ctx, points) {
  ctx.beginPath();
  points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
}
// V2201: intersection-aware surface detailing. Crossing locations are computed
// once at module load, not searched for every surface mark on every mobile frame.
function segmentIntersection(a, b, c, d) {
  const rX = b[0] - a[0], rY = b[1] - a[1], sX = d[0] - c[0], sY = d[1] - c[1];
  const den = rX * sY - rY * sX;
  if (Math.abs(den) < 1e-8) return null;
  const qX = c[0] - a[0], qY = c[1] - a[1];
  const t = (qX * sY - qY * sX) / den, u = (qX * rY - qY * rX) / den;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return [a[0] + t * rX, a[1] + t * rY];
}
const ROAD_JUNCTIONS = [];
for (let i = 0; i < ETRANOM_SETTLEMENT_LAYOUT_V2173.roads.length; i++) {
  const aRoad = ETRANOM_SETTLEMENT_LAYOUT_V2173.roads[i];
  for (let j = i + 1; j < ETRANOM_SETTLEMENT_LAYOUT_V2173.roads.length; j++) {
    const bRoad = ETRANOM_SETTLEMENT_LAYOUT_V2173.roads[j];
    for (let ai = 1; ai < aRoad.points.length; ai++) for (let bi = 1; bi < bRoad.points.length; bi++) {
      const point = segmentIntersection(aRoad.points[ai - 1], aRoad.points[ai], bRoad.points[bi - 1], bRoad.points[bi]);
      if (point) ROAD_JUNCTIONS.push(Object.freeze({ x: point[0], y: point[1], radius: Math.max(aRoad.width, bRoad.width) * .58 + 10 }));
    }
  }
}
export const ETRANOM_ROAD_JUNCTIONS_V2201 = Object.freeze(ROAD_JUNCTIONS);
function isInsideOtherRoadCorridor(x, y, currentRoadId, margin = 8) {
  // Only the immediate junction core needs its paving joints suppressed; the
  // broad road strokes already merge cleanly and stay fully continuous.
  return ROAD_JUNCTIONS.some(junction => Math.hypot(x - junction.x, y - junction.y) < junction.radius + margin);
}
function drawRoad(ctx, road, camX = 0, camY = 0) {
  const pts = road.points;
  const minX = Math.min(...pts.map(p => p[0])), maxX = Math.max(...pts.map(p => p[0]));
  const minY = Math.min(...pts.map(p => p[1])), maxY = Math.max(...pts.map(p => p[1]));
  if (maxX < camX - 220 || minX > camX + 940 || maxY < camY - 220 || minY > camY + 900) return false;
  const w = road.width;
  const palettes = {
    city: { shoulder: '#393a38', edge: '#57564f', base: '#837f73', wear: '#aaa18d', joint: 'rgba(39,37,33,.30)', stone: '#777469' },
    grain: { shoulder: '#3a3024', edge: '#69543a', base: '#92764e', wear: '#b29768', joint: 'rgba(44,34,23,.30)', stone: '#81704f' },
    rootwood: { shoulder: '#283127', edge: '#49483b', base: '#69634f', wear: '#81795e', joint: 'rgba(25,31,25,.34)', stone: '#626552' },
    ironhollow: { shoulder: '#303135', edge: '#4b4a48', base: '#74716a', wear: '#979187', joint: 'rgba(28,28,29,.36)', stone: '#77766f' }
  };
  const palette = palettes[road.zone] || palettes.city;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // Bed shadow, compacted shoulder, stone edge and a worn travel strip.
  path(ctx, pts); ctx.strokeStyle = 'rgba(7,9,8,.32)'; ctx.lineWidth = w + 22; ctx.stroke();
  path(ctx, pts); ctx.strokeStyle = palette.shoulder; ctx.lineWidth = w + 14; ctx.stroke();
  path(ctx, pts); ctx.strokeStyle = palette.edge; ctx.lineWidth = w + 5; ctx.stroke();
  path(ctx, pts); ctx.strokeStyle = palette.base; ctx.lineWidth = w; ctx.stroke();
  path(ctx, pts); ctx.strokeStyle = palette.wear; ctx.lineWidth = w * .62; ctx.stroke();
  path(ctx, pts); ctx.strokeStyle = 'rgba(224,211,183,.22)'; ctx.lineWidth = 1.3; ctx.setLineDash([14, 22]); ctx.stroke(); ctx.setLineDash([]);

  // Offset transverse joints make each street read as a laid surface, not a flat ribbon.
  let markIndex = 0;
  for (let segment = 1; segment < pts.length; segment++) {
    const [ax, ay] = pts[segment - 1], [bx, by] = pts[segment];
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy);
    if (length < 1) continue;
    const tx = dx / length, ty = dy / length, nx = -ty, ny = tx;
    const step = road.zone === 'city' ? 31 : 36;
    const offset = (road.zone === 'rootwood' ? 0.43 : road.zone === 'ironhollow' ? 0.19 : 0.31) * step;
    for (let distance = step - offset; distance < length; distance += step) {
      const t = distance / length, x = ax + dx * t, y = ay + dy * t;
      if (isInsideOtherRoadCorridor(x, y, road.id, 9)) continue;
      if (x < camX - 240 || x > camX + 960 || y < camY - 240 || y > camY + 920) continue;
      const shift = ((markIndex++ % 2) ? 4 : -4);
      const half = w * (.32 + ((markIndex % 3) * .025));
      ctx.strokeStyle = palette.joint; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x + nx * (-half) + tx * shift, y + ny * (-half) + ty * shift);
      ctx.lineTo(x + nx * half + tx * shift, y + ny * half + ty * shift); ctx.stroke();
    }
    // Broken edge stones, spaced and slightly varied to avoid a rigid tiled outline.
    for (const side of [-1, 1]) {
      for (let distance = 24 + (segment * 13 % 29); distance < length; distance += 48) {
        const t = distance / length, x = ax + dx * t + nx * side * (w * .5 + 5), y = ay + dy * t + ny * side * (w * .5 + 5);
        if (isInsideOtherRoadCorridor(x, y, road.id, 4)) continue;
        if (x < camX - 220 || x > camX + 940 || y < camY - 220 || y > camY + 900) continue;
        const seed = segment * 101 + Math.floor(distance / 48) * 17 + (side + 1) * 9;
        const radius = 3.0 + Math.sin(seed * .7) * .8;
        ctx.fillStyle = palette.stone; ctx.beginPath(); ctx.ellipse(x, y, radius * 1.35, radius * .72, Math.atan2(dy, dx), 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(18,19,17,.34)'; ctx.lineWidth = .8; ctx.stroke();
        ctx.strokeStyle = 'rgba(223,212,187,.24)'; ctx.beginPath(); ctx.moveTo(x - radius, y - 1); ctx.lineTo(x + radius * .2, y - 2); ctx.stroke();
      }
    }
  }
  // Biome-specific small wear, kept within the road shoulder and deterministic.
  if (road.zone === 'grain' || road.zone === 'rootwood' || road.zone === 'ironhollow') {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let d = 52; d < length; d += 108) {
        const t = d / length, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
        if (x < camX - 240 || x > camX + 960 || y < camY - 240 || y > camY + 920) continue;
        if (road.zone === 'grain') {
          ctx.strokeStyle = 'rgba(177,151,91,.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 3, y + 2); ctx.lineTo(x + 2, y - 5); ctx.stroke();
        } else if (road.zone === 'rootwood') {
          ctx.fillStyle = 'rgba(75,103,67,.58)'; ctx.beginPath(); ctx.ellipse(x + 4, y - 3, 4, 2, .3, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(174,174,165,.58)'; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + 1, y - 3); ctx.lineTo(x + 5, y + 1); ctx.lineTo(x, y + 3); ctx.closePath(); ctx.fill();
        }
      }
    }
  }
  ctx.restore();
  return true;
}
function drawPlaza(ctx, time=0) {
  const {x,y,gardenRadius,stoneRadius,waterRadius}=ETRANOM_SETTLEMENT_LAYOUT_V2173.plaza;
  ctx.save();
  // Symmetric planted ring, stone walk ring and central fountain.
  ctx.fillStyle='rgba(15,22,17,.28)'; ctx.beginPath();ctx.arc(x,y+10,gardenRadius+8,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#496746';ctx.beginPath();ctx.arc(x,y,gardenRadius,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#b6a078';ctx.lineWidth=8;ctx.beginPath();ctx.arc(x,y,stoneRadius+8,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#aaa18e';ctx.beginPath();ctx.arc(x,y,stoneRadius,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(70,62,50,.35)';ctx.lineWidth=1.5;
  for(let a=0;a<24;a++){const ang=a*Math.PI/12;const r1=stoneRadius-15,r2=stoneRadius-4;ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*r1,y+Math.sin(ang)*r1);ctx.lineTo(x+Math.cos(ang)*r2,y+Math.sin(ang)*r2);ctx.stroke();}
  // Radial garden dividers and flower/hedge clusters.
  for(let a=0;a<8;a++){const ang=a*Math.PI/4;ctx.strokeStyle='#c6b68d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*waterRadius*1.35,y+Math.sin(ang)*waterRadius*1.35);ctx.lineTo(x+Math.cos(ang)*(gardenRadius-15),y+Math.sin(ang)*(gardenRadius-15));ctx.stroke();}
  for(let a=0;a<16;a++){const ang=a*Math.PI/8,r=160+(a%2)*5,cx=x+Math.cos(ang)*r,cy=y+Math.sin(ang)*r;ctx.fillStyle=a%3?'#6e8c54':'#829b5c';ctx.beginPath();ctx.arc(cx,cy,8+(a%3),0,Math.PI*2);ctx.fill();ctx.fillStyle=a%2?'#d7b6c3':'#e3d18d';ctx.beginPath();ctx.arc(cx+2,cy-2,2.2,0,Math.PI*2);ctx.fill();}
  // Fountain plinth and water basin.
  ctx.fillStyle='#675d50';ctx.beginPath();ctx.arc(x,y+3,waterRadius+11,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e0c99b';ctx.lineWidth=5;ctx.stroke();
  ctx.fillStyle='#397d83';ctx.beginPath();ctx.arc(x,y,waterRadius,0,Math.PI*2);ctx.fill();
  const pulse=(Math.sin(time/620)+1)/2;ctx.strokeStyle=`rgba(198,237,224,${.3+pulse*.45})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,waterRadius*.42+pulse*8,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#c1aa7d';ctx.beginPath();ctx.arc(x,y-9,15,0,Math.PI*2);ctx.fill();ctx.fillRect(x-5,y-38,10,30);ctx.beginPath();ctx.arc(x,y-42,9,0,Math.PI*2);ctx.fill();
  // Four lampposts and benches at the cardinal approaches.
  for(const [dx,dy] of [[0,-205],[205,0],[0,205],[-205,0]]){
    const lx=x+dx,ly=y+dy;ctx.fillStyle='#493c30';ctx.fillRect(lx-3,ly-20,6,24);ctx.fillStyle='#f2cf82';ctx.shadowColor='#f2bf66';ctx.shadowBlur=10;ctx.beginPath();ctx.arc(lx,ly-24,5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
  for(const [dx,dy] of [[-105,-165],[105,-165],[-105,165],[105,165]]){const bx=x+dx,by=y+dy;ctx.fillStyle='#66482f';ctx.fillRect(bx-20,by-5,40,7);ctx.fillRect(bx-15,by+2,4,8);ctx.fillRect(bx+11,by+2,4,8);ctx.strokeStyle='#c29b64';ctx.strokeRect(bx-20,by-5,40,7);}
  ctx.restore();
}
export function drawSettlementLayoutV2173(ctx,camX=0,camY=0,time=0,options={}){
  if(!ctx||typeof ctx.beginPath!=='function')return Object.freeze({drawn:false,version:2173});
  let drawn=0;
  for(const road of ETRANOM_SETTLEMENT_LAYOUT_V2173.roads){if(drawRoad(ctx,road,camX,camY))drawn++;}
  if(options.skipLegacyPlaza!==true&&1500>=camX-260&&1500<=camX+980&&1050>=camY-260&&1050<=camY+900)drawPlaza(ctx,time);
  return Object.freeze({drawn:true,version:2173,roadCount:drawn,plaza:'central-fountain-square'});
}
export function auditSettlementLayoutV2173(){
  const issues=[],ids=new Set();
  for(const road of ETRANOM_SETTLEMENT_LAYOUT_V2173.roads){if(ids.has(road.id))issues.push(`duplicate_road:${road.id}`);ids.add(road.id);if(!['city','grain','rootwood','ironhollow'].includes(road.zone))issues.push(`unknown_zone:${road.id}`);if(!(road.width>=48&&road.width<=120))issues.push(`road_width:${road.id}`);if(road.points.length<2||road.points.some(p=>p.length!==2||p.some(n=>!Number.isFinite(n))))issues.push(`invalid_geometry:${road.id}`);}
  return Object.freeze({ok:issues.length===0,version:2173,roadCount:ids.size,intersectionAwareSurfaceDetail:true,zones:['city','grain','rootwood','ironhollow'],plaza:ETRANOM_SETTLEMENT_LAYOUT_V2173.plaza,issues:Object.freeze(issues)});
}
if(typeof window!=='undefined'){window.ETRANOM_SETTLEMENT_LAYOUT_V2173=ETRANOM_SETTLEMENT_LAYOUT_V2173;window.ETRANOM_SETTLEMENT_LAYOUT_AUDIT_V2173=auditSettlementLayoutV2173();}
