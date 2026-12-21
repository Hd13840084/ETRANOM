/* ETRANOM V4801-V4890 walk-only shrines stalls altars: walk over the spot.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[[null, "shrine-fire", 0.68, 0.72, "🔥 معبد آتش سنا"], [null, "stall-potion", 0.42, 0.64, "🧪 غرفه معجون"], [null, "stall-market", 0.58, 0.64, "🛒 غرفه بازار"], ["region", "altar-root", 0.92, 0.52, "🕯 محراب ریشه‌ها"], ["region", "obelisk-ash", 0.16, 0.52, "🗼 ستون خاکستر"], ["region", "nest-hawk", 0.46, 0.18, "🦅 آشیانه شاهین"], ["grainfield", "bakery-yard", 0.66, 0.36, "🍞 نانوایی طلا"], ["rootwood", "herb-cottage", 0.66, 0.36, "🌿 کلبه گیاه‌شناس"], ["ironhollow", "cartwright-yard", 0.66, 0.36, "🛒 گاری‌سازی سنگ‌آهن"]];
export function walkShrine(prog,id){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.xp=(prog.xp||0)+25;prog.gold=(prog.gold||0)+15;
 if(id.includes('cave')||id.includes('dungeon')||id.includes('boss'))prog.materials=(prog.materials||0)+2;
 if(id.includes('garden')||id.includes('herb')||id.includes('bakery'))prog.herbs=(prog.herbs||0)+2;
 if(id.includes('smelter')||id.includes('miners')||id.includes('cartwright'))prog.ore=(prog.ore||0)+2;
 if(id.includes('shrine')||id.includes('altar')||id.includes('camp'))prog.hp=9999;
 return{ok:true,id};
}
export function cityBonus(prog,today){
 const c=prog.walkClaims||{};
 const done=["shrine-fire", "stall-potion", "stall-market"].filter(id=>c['walk-shrines-city-'+id]===today).length;
 if(done<3||c['walk-shrines-bonus']===today)return{ok:false,done};
 c['walk-shrines-bonus']=today;prog.walkClaims=c;
 prog.gold=(prog.gold||0)+110;prog.power=(prog.power||0)+1;
 return{ok:true,done,gold:110};
}
export function audit(){
 const p={gold:0,xp:0,power:0,herbs:0,materials:0,ore:0,walkClaims:{}};
 let ok=walkShrine(p,SPOTS[0][1]).ok&&p.xp===25;
 ok=ok&&!walkShrine(p,'nope').ok;
 ["shrine-fire", "stall-potion", "stall-market"].forEach(id=>{p.walkClaims['walk-shrines-city-'+id]='d';});
 const r=cityBonus(p,'d');ok=ok&&r.ok&&!cityBonus(p,'d').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,xp:p.xp,power:p.power};
}
