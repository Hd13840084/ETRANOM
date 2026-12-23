import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v190');
assert.ok(html.includes("farLabel:'🚶 رفتن پیش '+curB.npc"),'far keeper named');
assert.ok(html.includes("farLabel:'🚶 رفتن به خروج '+curB.name"),'far exit named');
assert.ok(html.includes('if(bd<230)return best;best.far=true;best.label=best.farLabel;return best'),'indoors never generic');
assert.ok(html.includes('if(near.far){moveTarget={x:near.tx,y:near.ty};return}'),'far click walks hero there');
assert.ok(html.includes("label(z.cx,1612,'⬇️ خروج'"),'exit label centred on ring');
assert.ok(!html.includes('label(z.cx+146,1645'),'old offset exit label gone');
// simulate interior nearest-target choice (inn: keeper 1040,980 exit 704,1660)
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
function nearIn(hx,hy){const k=dist(hx,hy,1040,980),e=dist(hx,hy,704,1660);
 const best=k<e?{type:'keeper',d:k}:{type:'exit',d:e};best.far=best.d>=230;return best}
assert.deepEqual(nearIn(704,1560),{type:'exit',d:100,far:false}); // spawn: exit in range
assert.equal(nearIn(704,700).type,'keeper');assert.equal(nearIn(704,700).far,true); // mid-room: named far target, not generic
assert.equal(nearIn(1040,1120).far,false); // south of counter still talks to inn keeper
console.log('interior-interact-v190 ok: act button always names nearest keeper/exit indoors, far click walks there, exit label centred');
