/* ETRANOM V5161-V5250 walk-only daily treasure dig: one mound hides treasure each day.
   No buttons, no travel buttons: movement and interaction only. */
export const SPOTS=[["region", "dig-a", 0.25, 0.35, "🏺 تپه خاک الف"], ["region", "dig-b", 0.45, 0.65, "🏺 تپه خاک ب"], ["region", "dig-c", 0.65, 0.35, "🏺 تپه خاک ج"], ["region", "dig-d", 0.85, 0.65, "🏺 تپه خاک د"], [null, "dig-city", 0.3, 0.8, "🏺 خاک باغ شهر"], ["grainfield", "dig-grain", 0.6, 0.6, "🏺 خاک کشتزار"], ["rootwood", "dig-root", 0.4, 0.6, "🏺 خاک ریشه‌چوب"], ["ironhollow", "dig-iron", 0.6, 0.6, "🏺 خاک سنگ‌آهن"]];
export function digSpotForDay(day){
 let h=0;for(const c of String(day))h=(h*31+c.charCodeAt(0))>>>0;
 return SPOTS[h%SPOTS.length][1];
}
export function dig(prog,id,today){
 if(!SPOTS.some(s=>s[1]===id))return{ok:false};
 prog.digDay=prog.digDay||null;
 if(prog.digDay===today)return{ok:false,already:true};
 if(id!==digSpotForDay(today)){prog.xp=(prog.xp||0)+5;return{ok:true,found:false};}
 prog.digDay=today;prog.gold=(prog.gold||0)+200;prog.materials=(prog.materials||0)+5;prog.gems=(prog.gems||0)+1;prog.xp=(prog.xp||0)+50;
 return{ok:true,found:true};
}
export function audit(){
 const p={xp:0,gold:0,materials:0,gems:0};
 const right=digSpotForDay('2026-12-21');
 let ok=dig(p,right,'2026-12-21').found&&p.gold===200&&p.gems===1;
 ok=ok&&dig(p,right,'2026-12-21').already===true;
 const wrong=SPOTS.find(s=>s[1]!==digSpotForDay('2026-12-22'))[1];
 ok=ok&&dig(p,wrong,'2026-12-22').found===false;
 return{ok,spots:SPOTS.length,gold:p.gold,gems:p.gems};
}
