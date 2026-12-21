/* ETRANOM V5611-V5700 walk-only اسکورت کاروان خاکستر: walk over the spot. No buttons, no travel buttons. */
export const SPOTS=[[null, "escort-1", 0.5, 0.78, "🐫 کاروان ۱ · میدان شهر"], [null, "escort-2", 0.5, 0.5, "🐫 کاروان ۲ · فواره"], [null, "escort-3", 0.5, 0.22, "🐫 کاروان ۳ · دروازه شمالی"], ["region", "escort-4", 0.25, 0.5, "🐫 کاروان ۴ · جنگل سوخته"], ["region", "escort-5", 0.5, 0.5, "🐫 کاروان ۵ · تپه‌های خاکستر"], ["region", "escort-6", 0.78, 0.5, "🐫 کاروان ۶ · رود ورداش"]];
export function visit(prog,id,today){
 const i=SPOTS.findIndex(s=>s[1]===id);if(i<0)return{ok:false};
 prog.escort=prog.escort||{day:null,step:0};
 if(prog.escort.day!==today)prog.escort={day:today,step:0};
 if(i!==prog.escort.step)return{ok:false,next:prog.escort.step+1};
 prog.escort.step+=1;prog.xp=(prog.xp||0)+25;prog.gold=(prog.gold||0)+20;
 let complete=prog.escort.step>=SPOTS.length;
 if(complete){prog.gold+=220;prog.power=(prog.power||0)+1;prog.materials=(prog.materials||0)+4;}
 return{ok:true,complete,count:prog.escort.step};
}
export function audit(){
 const p={xp:0,gold:0,power:0,materials:0};
 let ok=visit(p,SPOTS[1][1],'d').next===1;
 for(const s of SPOTS)ok=visit(p,s[1],'d').ok&&ok;
 ok=ok&&p.power===1;
 return{ok,spots:SPOTS.length,gold:p.gold,power:p.power};
}
