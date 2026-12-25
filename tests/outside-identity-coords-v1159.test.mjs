import fs from 'node:fs';const s=fs.readFileSync('assets/outside-city-v996.js','utf8');
const DW=4096,DH=4054,W=20480,H=8108;let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const rect=d=>({x:((d-1)%5)*DW,y:Math.floor((d-1)/5)*DH});
const inside=(d,x,y,m=0)=>{const r=rect(d);return x>=r.x-m&&x<r.x+DW+m&&y>=r.y-m&&y<r.y+DH+m};
// interact anchors all 10
const types=['outsideLake1137','outsideFalls1138','outsideMine1151','outsideRuins1152','outsideFarm1153','outsideShore1154','outsideMill1155','outsideWatch1156','outsideGlow1157','outsideAsh1158'];
types.forEach((t,i)=>{const m=s.match(new RegExp("type:'"+t+"',x:(\\d+),y:(\\d+)"));ok(!!m,t+' anchor exists');
 if(m){const x=+m[1],y=+m[2];ok(x>=0&&x<W&&y>=0&&y<H,t+' in world '+x+','+y);ok(inside(i+1,x,y),t+' inside region '+(i+1));}});
// no identity coordinate beyond world: scan draw+collision+panel blocks for large literals in coord ranges
const blocks=[['v1159 region 6','v1159 region 7',6],['v1159 region 7','v1156 region 8',7]];
for(const[a,b,d]of blocks){const seg=s.slice(s.indexOf(a),s.indexOf(b));
 const xs=[...seg.matchAll(/\b(\d{4,5})\b/g)].map(m=>+m[1]).filter(v=>v>3000);
 ok(xs.every(v=>v<W),'region'+d+' draw literals in world max '+Math.max(...xs));}
// push anchors region6/7 inside district (allow pier/water south margin)
for(const[a,b,d]of blocks){const seg=s.slice(s.indexOf(a),s.indexOf(b));
 const ps=[...seg.matchAll(/push\((\d+),(\d+),/g)].map(m=>[+m[1],+m[2]]);
 ok(ps.length>=5,'region'+d+' entities '+ps.length);
 ok(ps.every(([x,y])=>inside(d,x,y,60)),'region'+d+' push anchors in district '+JSON.stringify(ps));}
// collision + pier walkable moved
ok(s.includes('Math.abs(px-1096)<46&&py>6212&&py<6428'),'pier deck walkable row2');
ok(!/px-2[0-9]{4}/.test(s),'no collision beyond world');
ok(s.includes('compass996(1736,6158)')&&s.includes('compass996(5736,6158)'),'panel compass row2');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
