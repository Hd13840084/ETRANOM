/* ETRANOM V4711-V4800 walk-only bridges ferry mill: walk over the spot.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[[null, "bridge-north", 0.5, 0.18, "🌉 پل دروازه شمالی"], [null, "statue-ash", 0.38, 0.52, "🗿 تندیس خاکستر"], [null, "garden-quiet", 0.18, 0.72, "🌸 باغ آرام شهر"], ["region", "ferry-vardash", 0.62, 0.78, "⛵ گذر رود ورداش"], ["region", "cave-thorn", 0.3, 0.78, "🕳 غار بیشه خارزار"], ["region", "ruins-gate", 0.92, 0.78, "🏛 دروازه ویرانه ریشه‌پوش"], ["grainfield", "mill-wheel", 0.34, 0.36, "🎡 آسیاب امید"], ["rootwood", "sawmill-yard", 0.34, 0.36, "🪚 چوب‌بری داران"], ["ironhollow", "smelter-yard", 0.34, 0.36, "🔥 ذوب‌خانه روها"]];
export function walkBridge(prog,id){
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
 const done=["bridge-north", "statue-ash", "garden-quiet"].filter(id=>c['walk-bridges-city-'+id]===today).length;
 if(done<3||c['walk-bridges-bonus']===today)return{ok:false,done};
 c['walk-bridges-bonus']=today;prog.walkClaims=c;
 prog.gold=(prog.gold||0)+100;prog.power=(prog.power||0)+1;
 return{ok:true,done,gold:100};
}
export function audit(){
 const p={gold:0,xp:0,power:0,herbs:0,materials:0,ore:0,walkClaims:{}};
 let ok=walkBridge(p,SPOTS[0][1]).ok&&p.xp===25;
 ok=ok&&!walkBridge(p,'nope').ok;
 ["bridge-north", "statue-ash", "garden-quiet"].forEach(id=>{p.walkClaims['walk-bridges-city-'+id]='d';});
 const r=cityBonus(p,'d');ok=ok&&r.ok&&!cityBonus(p,'d').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,xp:p.xp,power:p.power};
}
