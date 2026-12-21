/* ETRANOM V4891-V4980 walk-only gates tower dock: walk over the spot.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[[null, "watch-post", 0.84, 0.18, "🛡 پاسگاه آردن"], [null, "dock-ash", 0.16, 0.18, "⚓ اسکله خاکستر"], [null, "stable-yard", 0.84, 0.72, "🐴 حیاط اصطبل میرا"], ["region", "tower-gate", 0.78, 0.18, "🗼 دروازه برج باستانی"], ["region", "dungeon-gate", 0.3, 0.18, "🏰 دروازه سیاه‌چال خارزار"], ["region", "boss-lair", 0.92, 0.18, "👑 لانه باس منطقه"], ["grainfield", "granary-yard", 0.5, 0.72, "🌾 انبار غله کشتزار"], ["rootwood", "hunters-lodge", 0.5, 0.72, "🏹 کلبه شکارچیان سورین"], ["ironhollow", "miners-hall", 0.5, 0.72, "⛏ تالار معدنچیان کاوه"]];
export function walkGate(prog,id){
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
 const done=["watch-post", "dock-ash", "stable-yard"].filter(id=>c['walk-gates-city-'+id]===today).length;
 if(done<3||c['walk-gates-bonus']===today)return{ok:false,done};
 c['walk-gates-bonus']=today;prog.walkClaims=c;
 prog.gold=(prog.gold||0)+120;prog.power=(prog.power||0)+1;
 return{ok:true,done,gold:120};
}
export function audit(){
 const p={gold:0,xp:0,power:0,herbs:0,materials:0,ore:0,walkClaims:{}};
 let ok=walkGate(p,SPOTS[0][1]).ok&&p.xp===25;
 ok=ok&&!walkGate(p,'nope').ok;
 ["watch-post", "dock-ash", "stable-yard"].forEach(id=>{p.walkClaims['walk-gates-city-'+id]='d';});
 const r=cityBonus(p,'d');ok=ok&&r.ok&&!cityBonus(p,'d').ok;
 return{ok,spots:SPOTS.length,gold:p.gold,xp:p.xp,power:p.power};
}
